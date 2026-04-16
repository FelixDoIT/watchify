import axios from 'axios'
import { JIKAN_BASE_URL } from '../constants'
import { createDedupedGet } from './dedupeGet'

const jikan = axios.create({
  baseURL: JIKAN_BASE_URL,
  timeout: 15000,
})

// Tăng cacheTtlMs lên 30 giây để giảm số lần gọi lại Jikan
// (rate limit 3 req/s, 60 req/min)
const jikanGet = createDedupedGet(jikan, { cacheTtlMs: 30_000 })

const JIKAN_UNAVAILABLE_MESSAGE = 'Jikan is temporarily unavailable. Please try again in a moment.'
const JIKAN_BUSY_MESSAGE = 'Jikan is busy (429). Please wait a few seconds and try again.'

const normalizeJikanError = (error) => {
  if (error?.response?.status === 429) {
    return new Error(JIKAN_BUSY_MESSAGE)
  }

  if (error?.response?.status >= 500) {
    return new Error(JIKAN_UNAVAILABLE_MESSAGE)
  }

  // Lỗi mạng (ECONNABORTED, ECONNREFUSED, ERR_NETWORK, v.v.)
  if (error?.code || error?.request) {
    return new Error('Network error. Please check your connection and try again.')
  }

  return error
}

const getJikanList = async (path, config) => {
  try {
    const response = await jikanGet(path, config)

    const payload = response?.data

    if (payload?.status >= 400 || payload?.type === 'Exception') {
      throw new Error(JIKAN_UNAVAILABLE_MESSAGE)
    }

    if (!Array.isArray(payload?.data)) {
      throw new Error(JIKAN_UNAVAILABLE_MESSAGE)
    }

    return response
  } catch (error) {
    throw normalizeJikanError(error)
  }
}

const getJikanDetail = async (path) => {
  try {
    const response = await jikanGet(path)

    const payload = response?.data

    if (payload?.status >= 400 || payload?.type === 'Exception') {
      throw new Error(JIKAN_UNAVAILABLE_MESSAGE)
    }

    if (!payload?.data || typeof payload.data !== 'object') {
      throw new Error(JIKAN_UNAVAILABLE_MESSAGE)
    }

    return response
  } catch (error) {
    throw normalizeJikanError(error)
  }
}

// Retry interceptor cho 429 — dùng fresh config để tránh mutation leak
jikan.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response, config } = error

    if (!response || response.status !== 429 || !config) {
      return Promise.reject(error)
    }

    const retryCount = config.__retryCount || 0
    if (retryCount >= 3) {
      return Promise.reject(error)
    }

    // Clone config để tránh mutate object gốc (object được share qua dedupeGet)
    const retryConfig = { ...config, __retryCount: retryCount + 1 }

    const retryAfterHeader = Number(response.headers?.['retry-after'])
    const backoffMs = Number.isFinite(retryAfterHeader)
      ? retryAfterHeader * 1000
      : Math.min(8000, (retryCount + 1) * 2000)

    await new Promise((resolve) => setTimeout(resolve, backoffMs))

    return jikan(retryConfig)
  }
)

// Anime
export const getTrendingAnime = (page = 1) => getJikanList('/seasons/now', { params: { page } })
export const getAnimeDetail = (id) => getJikanDetail(`/anime/${id}`)
export const searchAnime = (query, page = 1) => getJikanList('/anime', { params: { q: query, sfw: true, page } })
export const getAnimeByGenre = (genreId, page = 1) => getJikanList('/anime', { params: { genres: genreId, sfw: true, page } })
export const getAnimeGenres = () => getJikanList('/genres/anime', { params: { filter: 'genres' } })

// Manga
export const getTrendingManga = (page = 1) => getJikanList('/top/manga', { params: { page } })
export const getMangaDetail = (id) => getJikanDetail(`/manga/${id}`)
export const searchManga = (query, page = 1) => getJikanList('/manga', { params: { q: query, sfw: true, page } })
export const getMangaByGenre = (genreId, page = 1) => getJikanList('/manga', { params: { genres: genreId, sfw: true, page } })
export const getMangaGenres = () => getJikanList('/genres/manga', { params: { filter: 'genres' } })