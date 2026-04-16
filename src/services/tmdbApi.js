import axios from 'axios'
import { TMDB_BASE_URL } from '../constants'
import { createDedupedGet } from './dedupeGet'

const tmdb = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'en-US',
  },
})

const tmdbGet = createDedupedGet(tmdb, { cacheTtlMs: 30_000 })

// Movies
export const getTrendingMovies = () => tmdbGet('/trending/movie/week')
export const getPopularMovies = (page = 1) => tmdbGet('/movie/popular', { params: { page } })
export const getTopRatedMovies = (page = 1) => tmdbGet('/movie/top_rated', { params: { page } })
export const getMovieDetail = (id) => tmdbGet(`/movie/${id}`)
export const getMovieVideos = (id) => tmdbGet(`/movie/${id}/videos`)
export const searchMovies = (query, page = 1) => tmdbGet('/search/movie', { params: { query, page } })
export const getMovieGenres = () => tmdbGet('/genre/movie/list')
export const getMoviesByGenre = (genreId, page = 1) => tmdbGet('/discover/movie', { params: { with_genres: genreId, page } })

// TV Shows
export const getTrendingTV = () => tmdbGet('/trending/tv/week')
export const getPopularTV = (page = 1) => tmdbGet('/tv/popular', { params: { page } })
export const getTVDetail = (id) => tmdbGet(`/tv/${id}`)
export const getTVVideos = (id) => tmdbGet(`/tv/${id}/videos`)
export const searchTV = (query, page = 1) => tmdbGet('/search/tv', { params: { query, page } })
export const getTVGenres = () => tmdbGet('/genre/tv/list')
export const getTVByGenre = (genreId, page = 1) => tmdbGet('/discover/tv', { params: { with_genres: genreId, page } })