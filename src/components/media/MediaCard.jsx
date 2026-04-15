import { Link } from 'react-router-dom'
import { getTMDBImage, formatDate, formatScore } from '../../utils'
import { showToast } from '../../utils/toast'
import { MEDIA_TYPES } from '../../constants'
import useBookmark from '../../hooks/useBookmark'

const MediaCard = ({ item, type }) => {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmark()
  const isJikan = type === MEDIA_TYPES.ANIME || type === MEDIA_TYPES.MANGA
  const mediaId = item.mal_id || item.id
  const bookmarked = isBookmarked(mediaId, type)

  const title = item.title || item.name || item.title_english || 'Unknown'
  const image = item.image ||
    (isJikan ? item.images?.jpg?.image_url : getTMDBImage(item.poster_path))
  const score = formatScore(isJikan ? item.score : item.vote_average)
  const year = isJikan
    ? (item.year || 'N/A')
    : formatDate(item.release_date || item.first_air_date)
  const typeLabel = type === MEDIA_TYPES.TV ? 'TV' : type.charAt(0).toUpperCase() + type.slice(1)

  const handleBookmark = (e) => {
    e.preventDefault()
    const data = { id: mediaId, type, title, image, score, year }

    if (bookmarked) {
      removeBookmark(mediaId, type)
      showToast('Removed from saved', 'success')
      return
    }

    addBookmark(data)
    showToast('Saved', 'success')
  }

  return (
    <Link
      to={`/detail/${type}/${item.mal_id || item.id}`}
      className="group relative overflow-hidden rounded-2xl border border-slate-300/20 bg-slate-900/70 shadow-lg shadow-black/25 transition duration-200 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-2xl hover:shadow-black/35"
    >
      {/* Image */}
      <div className="relative aspect-2/3 overflow-hidden">
        <img
          src={image || '/placeholder.svg'}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
          className="absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/35 bg-slate-950/70 text-lg leading-none backdrop-blur transition hover:scale-110"
        >
          {bookmarked ? '-' : '+'}
        </button>
        {/* Type Badge */}
        <span className="absolute top-2 left-2 rounded-full border border-slate-300/25 bg-teal-950/70 px-2 py-0.5 text-xs text-teal-200">
          {typeLabel}
        </span>
      </div>

      {/* Info */}
      <div className="p-3.5">
        <h3 className="text-sm font-semibold text-white truncate">{title}</h3>
        <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
          <span>⭐ {score}</span>
          <span>{year}</span>
        </div>
      </div>
    </Link>
  )
}

export default MediaCard