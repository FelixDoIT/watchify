import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Container, Badge, Button, Alert } from 'react-bootstrap'
import { getAnimeDetail, getMangaDetail } from '../../services/jikanApi'
import { getMovieDetail, getTVDetail, getMovieVideos, getTVVideos } from '../../services/tmdbApi'
import { getTMDBImage, getTMDBBackdrop, formatDate, formatScore, truncateText } from '../../utils'
import { showToast } from '../../utils'
import useBookmark from '../../hooks/useBookmark'
import useRecentlyViewed from '../../hooks/useRecentlyViewed'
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
  const { addRecentlyViewed } = useRecentlyViewed()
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
          if (!cancelled) {
            setItem(data); setTrailerKey(key); setBackdrop(bg)
            addRecentlyViewed({ id: data.mal_id, type, title: data.title || data.title_english, image: data.images?.jpg?.large_image_url, score: data.score, year: data.year })
          }

        } else if (isManga) {
          const res = await getMangaDetail(id)
          const data = res.data.data
          const bg = data?.images?.jpg?.large_image_url ?? null
          if (!cancelled) {
            setItem(data); setTrailerKey(null); setBackdrop(bg)
            addRecentlyViewed({ id: data.mal_id, type, title: data.title, image: data.images?.jpg?.large_image_url, score: data.score, year: data.year })
          }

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
            addRecentlyViewed({ id: data.id, type, title: data.title, image: getTMDBImage(data.poster_path), score: data.vote_average, year: data.release_date?.slice(0,4) })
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
            addRecentlyViewed({ id: data.id, type, title: data.name, image: getTMDBImage(data.poster_path), score: data.vote_average, year: data.first_air_date?.slice(0,4) })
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

  if (loading) return (
    <Container fluid="xl" className="py-5">
      <div className="rounded-3 bg-body-secondary skeleton-pulse mb-4" style={{ height: '48vh', minHeight: 280 }} />
      <div className="d-flex gap-4">
        <div className="flex-shrink-0 rounded-3 bg-body-secondary skeleton-pulse" style={{ width: 160, aspectRatio: '2/3' }} />
        <div className="flex-fill pt-2">
          <div className="rounded bg-body-secondary skeleton-pulse mb-3" style={{ height: 32, width: '60%' }} />
          <div className="rounded bg-body-secondary skeleton-pulse mb-2" style={{ height: 16, width: '35%' }} />
          <div className="rounded bg-body-secondary skeleton-pulse mb-2" style={{ height: 14, width: '100%' }} />
          <div className="rounded bg-body-secondary skeleton-pulse" style={{ height: 14, width: '80%' }} />
        </div>
      </div>
    </Container>
  )
  if (error) return (
    <Container fluid="xl" className="py-5">
      <Alert variant="danger" className="text-center py-5 rounded-3">
        <p className="fs-1 mb-2">😵</p>
        <p className="mb-0">{error}</p>
      </Alert>
    </Container>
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
      <div className="position-relative overflow-hidden" style={{ height: '48vh', minHeight: 280 }}>

        {/* Background: video or image */}
        {showVideo && trailerKey ? (
          <iframe
            className="position-absolute top-0 start-0 w-100 h-100"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&loop=1&playlist=${trailerKey}&controls=0&modestbranding=1&rel=0&showinfo=0`}
            allow="autoplay; encrypted-media"
            title="Trailer"
            style={{ border: 'none', pointerEvents: 'none', transform: 'scale(1.05)' }}
          />
        ) : (
          <img
            src={backdrop || poster || '/placeholder.svg'}
            alt={title}
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ objectFit: 'cover' }}
          />
        )}

        {/* Gradient overlays */}
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.85))' }} />
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.35), transparent)' }} />

        {/* Back button */}
        <Button
          variant="dark"
          size="sm"
          onClick={() => navigate(-1)}
          className="bg-opacity-75 rounded-pill position-absolute text-white fw-semibold"
          style={{ top: 16, left: 20, backdropFilter: 'blur(8px)' }}
        >
          ← Back
        </Button>

        {/* Camera toggle */}
        {!isManga && (
          <Button
            variant={trailerKey ? 'dark' : 'secondary'}
            size="sm"
            onClick={() => trailerKey && setShowVideo(v => !v)}
            aria-label={showVideo ? 'Show backdrop image' : 'Play trailer'}
            title={trailerKey ? (showVideo ? 'Show image' : 'Play trailer') : 'No trailer available'}
            className={`rounded-circle position-absolute d-flex align-items-center justify-content-center p-0 ${trailerKey ? 'bg-opacity-75 text-white' : 'opacity-50'}`}
            style={{ bottom: 16, right: 20, width: 44, height: 44, backdropFilter: 'blur(8px)', cursor: trailerKey ? 'pointer' : 'not-allowed' }}
          >
            <CameraIcon slashed={!showVideo} />
          </Button>
        )}
      </div>

      {/* ── Content ── */}
      <Container fluid="xl" className="pb-5">
        <div className="d-flex flex-column flex-md-row gap-4 gap-md-5">

          {/* Poster */}
          <div className="flex-shrink-0" style={{ width: 160 }}>
            <img
              src={poster || '/placeholder.svg'}
              alt={title}
              onError={e => { e.target.onerror = null; e.target.src = '/placeholder.svg' }}
              className="w-100 rounded-3 shadow-lg border"
            />
            <Button
              onClick={handleBookmark}
              variant={bookmarked ? 'info' : 'outline-secondary'}
              className={`w-100 mt-3 rounded-pill fw-semibold ${bookmarked ? 'text-dark' : ''}`}
            >
              {bookmarked ? '− Unsave' : '+ Save'}
            </Button>
          </div>

          {/* Info */}
          <div className="flex-fill pt-md-3">
            <h1 className="fw-bold mb-3">{title}</h1>

            {/* Meta */}
            <div className="d-flex flex-wrap gap-3 mb-3 text-body-secondary small">
              <span>⭐ {score}</span>
              <span>📅 {year}</span>
              <span>🎭 {typeLabel}</span>
              {isJikan && item.episodes && <span>📺 {item.episodes} eps</span>}
              {isJikan && item.status && <span>🔄 {item.status}</span>}
            </div>

            {/* Genres */}
            {genres && genres.length > 0 && (
              <div className="d-flex flex-wrap gap-2 mb-3">
                {genres.map(g => (
                  <Badge key={g.mal_id || g.id} bg="secondary" className="rounded-pill fw-normal">
                    {g.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Synopsis */}
            <p className="text-body-secondary lh-lg">{synopsis}</p>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Detail