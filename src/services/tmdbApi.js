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
export const getPopularMovies = () => tmdbGet('/movie/popular')
export const getTopRatedMovies = () => tmdbGet('/movie/top_rated')
export const getMovieDetail = (id) => tmdbGet(`/movie/${id}`)
export const searchMovies = (query) => tmdbGet('/search/movie', { params: { query } })
export const getMovieGenres = () => tmdbGet('/genre/movie/list')
export const getMoviesByGenre = (genreId) => tmdbGet('/discover/movie', { params: { with_genres: genreId } })

// TV Shows
export const getTrendingTV = () => tmdbGet('/trending/tv/week')
export const getPopularTV = () => tmdbGet('/tv/popular')
export const getTVDetail = (id) => tmdbGet(`/tv/${id}`)
export const searchTV = (query) => tmdbGet('/search/tv', { params: { query } })
export const getTVGenres = () => tmdbGet('/genre/tv/list')
export const getTVByGenre = (genreId) => tmdbGet('/discover/tv', { params: { with_genres: genreId } })