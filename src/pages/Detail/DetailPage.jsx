import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getAnimeDetail, getMangaDetail } from '../../services/jikanApi'
import { getMovieDetail, getTVDetail, getMovieVideos, getTVVideos } from '../../services/tmdbApi'
import { getTMDBImage, getTMDBBackdrop, formatDate, formatScore, truncateText } from '../../utils'
import { showToast } from '../../utils'
import useBookmark from '../../hooks/useBookmark'
import Spinner from '../../components/common/Spinner'
import { MEDIA_TYPES } from '../../constants'

// Camera icon — slashed when video is OFF (showing image), plain when video is ON
const CameraIcon = ({ slashed }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {slashed ? (
      <>
        <line x1="1" y1="1" x2="23" y2="23" />
        <path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34" />
        <circle cx="12" cy="13" r="3" />
      </>
    ) : (
      <>
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </>
    )}
  </svg>
)

const Detail = () => {
  const { type, id } = useParams()
  const navigate = useNavigate()
  const { isBookmarked, addBookmark, removeBookmark } = useBookmark()
  const [item, setItem] = useState(null)
  const [trailerKey, setTrailerKey] = useState(null)
  const [backdrop, setBackdrop] = useState(null)
  const [showVideo, setShowVideo] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const isManga = type === MEDIA_TYPES.MANGA
  const isJikan = type === MEDIA_TYPES.ANIME || isManga

  useEffect(() => {
    let cancelled = false
    const fetchDetail = async () => {
      try {
        setLoading(true)
        setError(null)
        setShowVideo(false)

        if (type === MEDIA_TYPES.ANIME) {
          const res = await getAnimeDetail(id)
          const data = res.data.data
          const key = data?.trailer?.youtube_id ?? null
          const bg = data?.trailer?.images?.maximum_image_url
            ?? data?.images?.jpg?.large_image_url
            ?? null
          if (!cancelled) { setItem(data); setTrailerKey(key); setBackdrop(bg) }

        } else if (isManga) {
          const res = await getMangaDetail(id)
          const data = res.data.data
          const bg = data?.images?.jpg?.large_image_url ?? null
          if (!cancelled) { setItem(data); setTrailerKey(null); setBackdrop(bg) }

        } else if (type === MEDIA_TYPES.MOVIE) {
          const [detailRes, videosRes] = await Promise.all([getMovieDetail(id), getMovieVideos(id)])
          const data = detailRes.data
          const videos = videosRes?.data?.results ?? []
          const trailer = videos.find(v => v.site === 'YouTube' && v.type === 'Trailer')
            ?? videos.find(v => v.site === 'YouTube')
          if (!cancelled) {
            setItem(data)
            setTrailerKey(trailer?.key ?? null)
            setBackdrop(getTMDBBackdrop(data.backdrop_path))
          }

        } else {
          const [detailRes, videosRes] = await Promise.all([getTVDetail(id), getTVVideos(id)])
          const data = detailRes.data
          const videos = videosRes?.data?.results ?? []
          const trailer = videos.find(v => v.site === 'YouTube' && v.type === 'Trailer')
            ?? videos.find(v => v.site === 'YouTube')
          if (!cancelled) {
            setItem(data)
            setTrailerKey(trailer?.key ?? null)
            setBackdrop(getTMDBBackdrop(data.backdrop_path))
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchDetail()
    return () => { cancelled = true }
  }, [type, id])

  if (loading) return <Spinner />
  if (error) return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-rose-300/35 bg-rose-500/10 py-16 text-center text-rose-200">
        <p className="text-4xl mb-3">😵</p>
        <p>{error}</p>
      </div>
    </div>
  )
  if (!item) return null

  const mediaId = item.mal_id || item.id
  const title = item.title || item.title_english || item.name || 'Unknown'
  const poster = isJikan ? item.images?.jpg?.large_image_url : getTMDBImage(item.poster_path)
  const score = isJikan ? formatScore(item.score) : formatScore(item.vote_average)
  const year = isJikan ? item.year : formatDate(item.release_date || item.first_air_date)
  const synopsis = truncateText(item.synopsis || item.overview || 'No description available.', 900)
  const genres = item.genres
  const typeLabel = type === MEDIA_TYPES.TV ? 'TV' : type.charAt(0).toUpperCase() + type.slice(1)
  const bookmarked = isBookmarked(mediaId, type)

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(mediaId, type)
      showToast('Removed from saved', 'success')
      return
    }
    addBookmark({ id: mediaId, type, title, image: poster, score, year })
    showToast('Saved', 'success')
  }

  return (
    <div>
      {/* ── Hero ── */}
      <div className="relative w-full overflow-hidden" style={{ height: '48vh', minHeight: '280px' }}>

        {/* Background: video or image */}
        {showVideo && trailerKey ? (
          <iframe
            className="absolute inset-0 w-full h-full scale-[1.05]"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&loop=1&playlist=${trailerKey}&controls=0&modestbranding=1&rel=0&showinfo=0`}
            allow="autoplay; encrypted-media"
            title="Trailer"
            style={{ border: 'none', pointerEvents: 'none' }}
          />
        ) : (
          <img
            src={backdrop || poster || '/placeholder.svg'}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-950/20 to-slate-950" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/40 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 sm:left-6 rounded-full border border-slate-300/20 bg-slate-950/70 px-4 py-1.5 text-sm font-semibold text-slate-300 backdrop-blur transition hover:border-slate-300/40 hover:text-white"
        >
          ← Back
        </button>

        {/* Camera toggle — hidden for manga */}
        {!isManga && (
          <button
            onClick={() => trailerKey && setShowVideo(v => !v)}
            aria-label={showVideo ? 'Show backdrop image' : 'Play trailer'}
            title={trailerKey ? (showVideo ? 'Show image' : 'Play trailer') : 'No trailer available'}
            className={`absolute bottom-4 right-4 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur transition
              ${trailerKey
                ? 'border-slate-300/30 bg-slate-950/70 text-slate-200 hover:border-teal-300/60 hover:bg-slate-900/90 hover:text-teal-300 cursor-pointer'
                : 'border-slate-300/15 bg-slate-950/50 text-slate-500 cursor-not-allowed'
              }`}
          >
            <CameraIcon slashed={!showVideo} />
          </button>
        )}
      </div>

      {/* ── Content ── */}
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 pb-12">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">

          {/* Poster — aligned with title */}
          <div className="w-40 sm:w-48 md:w-52 shrink-0 self-start">
            <img
              src={poster || '/placeholder.svg'}
              alt={title}
              onError={e => { e.target.onerror = null; e.target.src = '/placeholder.svg' }}
              className="w-full rounded-2xl shadow-2xl border border-slate-300/15"
            />
            <button
              onClick={handleBookmark}
              className={`w-full mt-4 py-2.5 rounded-full font-semibold transition
                ${bookmarked
                  ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
                  : 'bg-slate-900/80 text-slate-200 border border-slate-300/20 hover:bg-slate-900'
                }`}
            >
              {bookmarked ? '- Unsave' : '+ Save'}
            </button>
          </div>

          {/* Info — title lives here, never overlaps hero */}
          <div className="flex-1 pt-3 md:pt-4">
            <h1 className="mb-3 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl md:text-4xl">{title}</h1>

            {/* Meta */}
            <div className="flex flex-wrap gap-3 mb-4 text-sm text-slate-300">
              <span>⭐ {score}</span>
              <span>📅 {year}</span>
              <span>🎭 {typeLabel}</span>
              {isJikan && item.episodes && <span>📺 {item.episodes} eps</span>}
              {isJikan && item.status && <span>🔄 {item.status}</span>}
            </div>

            {/* Genres */}
            {genres && genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {genres.map(g => (
                  <span
                    key={g.mal_id || g.id}
                    className="rounded-full border border-slate-300/20 bg-slate-900/70 px-3 py-1 text-xs font-semibold text-slate-300"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Synopsis */}
            <p className="text-slate-200/85 leading-relaxed">{synopsis}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Detail