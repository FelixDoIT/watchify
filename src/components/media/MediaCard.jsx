import { Link } from 'react-router-dom'
import { Card, Badge, Button } from 'react-bootstrap'
import { getTMDBImage, formatDate, formatScore, truncateText, showToast, showPreview } from '../../utils'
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
    } else {
      addBookmark(data)
      showToast('Saved', 'success')
    }
  }

  const handlePreview = (e) => {
    e.preventDefault()
    showPreview({ id: mediaId, type, title, image, score, year, typeLabel, synopsis: truncateText(item.synopsis || item.overview, 200) })
  }

  return (
    <Link
      to={`/detail/${type}/${item.mal_id || item.id}`}
      className="text-decoration-none d-block h-100 media-card-wrap hover-lift"
    >
      <Card className="h-100 border overflow-hidden">
        <div className="position-relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
          <img
            src={image || '/placeholder.svg'}
            alt={title}
            className="w-100 h-100"
            style={{ objectFit: 'cover', transition: 'transform 0.3s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
          />
          <Button
            variant="light"
            size="sm"
            onClick={handlePreview}
            aria-label="Quick preview"
            className="position-absolute rounded-circle card-overlay-btn d-flex align-items-center justify-content-center p-0"
            style={{ bottom: 8, right: 8, width: 32, height: 32, fontSize: 14 }}
          >
            👁
          </Button>
          <Button
            variant="light"
            size="sm"
            onClick={handleBookmark}
            aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
            className="position-absolute rounded-circle d-flex align-items-center justify-content-center p-0"
            style={{ top: 8, right: 8, width: 36, height: 36, fontSize: 18 }}
          >
            {bookmarked ? '−' : '+'}
          </Button>
          <Badge bg="info" className="text-dark position-absolute top-0 start-0 m-2">
            {typeLabel}
          </Badge>
        </div>
        <Card.Body className="p-2">
          <Card.Title as="h6" className="mb-1 text-truncate small fw-semibold">{title}</Card.Title>
          <div className="d-flex justify-content-between small text-body-secondary">
            <span>⭐ {score}</span>
            <span>{year}</span>
          </div>
        </Card.Body>
      </Card>
    </Link>
  )
}

export default MediaCard
