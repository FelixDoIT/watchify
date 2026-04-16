import { useState, useEffect, useCallback } from 'react'
import { getPopularMovies, getTopRatedMovies, getMoviesByGenre, getMovieGenres, getPopularTV, getTVGenres, getTVByGenre } from '../services/tmdbApi'
import { sortMediaItems } from '../utils'

const useTMDBPage = ({ tab }) => {
  const [items, setItems] = useState([])
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenreState] = useState(null)
  const [sortBy, setSortBy] = useState('rating')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)

  const sortedItems = sortMediaItems(items, sortBy)

  // Wraps genre setter to atomically reset page + items (also called on tab change)
  const setSelectedGenre = useCallback((genre) => {
    setSelectedGenreState(genre)
    setPage(1)
    setItems([])
  }, [])

  useEffect(() => {
    let cancelled = false
    const loadGenres = async () => {
      try {
        const res = tab === 'movie' ? await getMovieGenres() : await getTVGenres()
        const list = Array.isArray(res?.data?.genres) ? res.data.genres : []
        if (!cancelled) setGenres(list)
      } catch {
        if (!cancelled) setGenres([])
      }
    }
    loadGenres()
    return () => { cancelled = true }
  }, [tab])

  useEffect(() => {
    let cancelled = false
    const isFirstPage = page === 1
    const loadItems = async () => {
      try {
        if (isFirstPage) { setLoading(true); setError(null) }
        else setLoadingMore(true)

        let results = []
        let totalPages = 1

        if (selectedGenre) {
          const res = tab === 'movie'
            ? await getMoviesByGenre(selectedGenre, page)
            : await getTVByGenre(selectedGenre, page)
          results = Array.isArray(res?.data?.results) ? res.data.results : []
          totalPages = res?.data?.total_pages ?? 1
        } else if (tab === 'movie') {
          if (isFirstPage) {
            const [popularRes, topRatedRes] = await Promise.all([getPopularMovies(1), getTopRatedMovies(1)])
            const popular = Array.isArray(popularRes?.data?.results) ? popularRes.data.results : []
            const topRated = Array.isArray(topRatedRes?.data?.results) ? topRatedRes.data.results : []
            const merged = [...popular, ...topRated]
            results = merged.filter((item, index, arr) => arr.findIndex((c) => c.id === item.id) === index)
            totalPages = popularRes?.data?.total_pages ?? 1
          } else {
            const res = await getPopularMovies(page)
            results = Array.isArray(res?.data?.results) ? res.data.results : []
            totalPages = res?.data?.total_pages ?? 1
          }
        } else {
          const res = await getPopularTV(page)
          results = Array.isArray(res?.data?.results) ? res.data.results : []
          totalPages = res?.data?.total_pages ?? 1
        }

        if (!cancelled) {
          setHasMore(page < totalPages)
          if (isFirstPage) setItems(results)
          else setItems(prev => [...prev, ...results])
        }
      } catch (err) {
        if (!cancelled) {
          if (isFirstPage) setItems([])
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!cancelled) {
          if (isFirstPage) setLoading(false)
          else setLoadingMore(false)
        }
      }
    }
    loadItems()
    return () => { cancelled = true }
  }, [selectedGenre, tab, page])

  const loadMore = useCallback(() => setPage(prev => prev + 1), [])

  return {
    sortedItems, genres, selectedGenre, setSelectedGenre,
    sortBy, setSortBy, loading, loadingMore, hasMore, loadMore, error,
  }
}

export default useTMDBPage