import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getAnimeDetail, getMangaDetail } from '../../services/jikanApi'
import { getMovieDetail, getTVDetail } from '../../services/tmdbApi'
import { getTMDBImage, formatDate, formatScore, truncateText } from '../../utils'
import { showToast } from '../../utils/toast'
import useBookmark from '../../hooks/useBookmark'
import Spinner from '../../components/common/Spinner'
import { MEDIA_TYPES } from '../../constants'

const Detail = () => {
  const { type, id } = useParams()
  const navigate = useNavigate()
  const { isBookmarked, addBookmark, removeBookmark } = useBookmark()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchDetail = async () => {
      try {
        setLoading(true)
        setError(null)
        let res
        if (type === MEDIA_TYPES.ANIME) res = await getAnimeDetail(id)
        else if (type === MEDIA_TYPES.MANGA) res = await getMangaDetail(id)
        else if (type === MEDIA_TYPES.MOVIE) res = await getMovieDetail(id)
        else res = await getTVDetail(id)
        const isJikanRes = type === MEDIA_TYPES.ANIME || type === MEDIA_TYPES.MANGA
        if (!cancelled) setItem(isJikanRes ? res.data.data : res.data)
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

  const isJikan = type === MEDIA_TYPES.ANIME || type === MEDIA_TYPES.MANGA
  const mediaId = item.mal_id || item.id
  const title = item.title || item.title_english || item.name || 'Unknown'
  const image = isJikan ? item.images?.jpg?.large_image_url : getTMDBImage(item.poster_path)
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
    addBookmark({ id: mediaId, type, title, image, score, year })
    showToast('Saved', 'success')
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 rounded-full border border-slate-300/20 bg-slate-900/70 px-4 py-1.5 text-sm font-semibold text-slate-300 transition hover:border-slate-300/40 hover:text-white"
      >
        ← Back
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <div className="w-full md:w-64 shrink-0">
          <img
            src={image || '/placeholder.svg'}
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

        {/* Info */}
        <div className="flex-1">
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">{title}</h1>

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
  )
}

export default Detail