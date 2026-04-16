import { useState, useEffect } from 'react'
import { getPopularMovies, getTopRatedMovies, getMoviesByGenre, getMovieGenres, getPopularTV, getTVGenres, getTVByGenre } from '../services/tmdbApi'
import { sortMediaItems } from '../utils'

const useTMDBPage = ({ tab }) => {
  const [items, setItems] = useState([])
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [sortBy, setSortBy] = useState('rating')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const sortedItems = sortMediaItems(items, sortBy)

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
    const loadItems = async () => {
      try {
        setLoading(true)
        setError(null)

        let results = []
        if (selectedGenre) {
          const res = tab === 'movie'
            ? await getMoviesByGenre(selectedGenre)
            : await getTVByGenre(selectedGenre)
          results = Array.isArray(res?.data?.results) ? res.data.results : []
        } else if (tab === 'movie') {
          const [popularRes, topRatedRes] = await Promise.all([getPopularMovies(), getTopRatedMovies()])
          const popular = Array.isArray(popularRes?.data?.results) ? popularRes.data.results : []
          const topRated = Array.isArray(topRatedRes?.data?.results) ? topRatedRes.data.results : []
          const merged = [...popular, ...topRated]
          results = merged.filter((item, index, arr) => arr.findIndex((current) => current.id === item.id) === index)
        } else {
          const res = await getPopularTV()
          results = Array.isArray(res?.data?.results) ? res.data.results : []
        }

        if (!cancelled) setItems(results)
      } catch (err) {
        if (!cancelled) {
          setItems([])
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadItems()
    return () => { cancelled = true }
  }, [selectedGenre, tab])

  return {
    sortedItems,
    genres,
    selectedGenre,
    setSelectedGenre,
    sortBy,
    setSortBy,
    loading,
    error,
  }
}

export default useTMDBPage