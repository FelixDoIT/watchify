import { TMDB_IMAGE_BASE_URL, TMDB_BACKDROP_BASE_URL } from '../constants'

const getMediaDate = (item) => {
  const value =
    item.release_date ||
    item.first_air_date ||
    item.aired?.from ||
    item.published?.from ||
    (item.year ? `${item.year}-01-01` : null)

  return value ? new Date(value) : new Date('1970-01-01')
}

export const getMediaYear = (item) => {
  if (item?.year) return Number(item.year) || 0
  return getMediaDate(item).getFullYear()
}

export const getMediaRating = (item) => {
  const rating = item?.vote_average ?? item?.score
  const numericRating = Number(rating)
  return Number.isFinite(numericRating) ? numericRating : 0
}

export const sortMediaItems = (items, sortBy) => {
  const list = Array.isArray(items) ? [...items] : []

  return list.sort((a, b) => {
    if (sortBy === 'rating') {
      return getMediaRating(b) - getMediaRating(a)
    }

    if (sortBy === 'year') {
      return getMediaYear(b) - getMediaYear(a)
    }

    return 0
  })
}

export const getTMDBImage = (path) => {
  if (!path) return '/placeholder.svg'
  return `${TMDB_IMAGE_BASE_URL}${path}`
}

export const getTMDBBackdrop = (path) => {
  if (!path) return null
  return `${TMDB_BACKDROP_BASE_URL}${path}`
}

export const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).getFullYear()
}

export const formatScore = (score) => {
  if (score === null || score === undefined || score === '') return 'N/A'
  const numericScore = Number(score)
  if (!Number.isFinite(numericScore)) return 'N/A'
  return numericScore.toFixed(1)
}

export const truncateText = (text, maxLength = 150) => {
  if (!text) return 'No description available.'
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export const TOAST_EVENT = 'watchify-toast'

export const showToast = (message, type = 'info') => {
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, { detail: { message, type } })
  )
}

export const PREVIEW_EVENT = 'watchify-preview'

export const showPreview = (data) => {
  window.dispatchEvent(new CustomEvent(PREVIEW_EVENT, { detail: data }))
}