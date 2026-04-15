import { useState, useEffect } from 'react'
import { sortMediaItems } from '../utils'

/**
 * Shared state logic for Jikan-powered pages (Anime, Manga).
 * Handles genres fetch, genre filter, sort, and offline fallback.
 */
const useJikanPage = ({ fetchDefault, fetchByGenre, fetchGenres, fallback = [] }) => {
  const [items, setItems] = useState([])
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [sortBy, setSortBy] = useState('rating')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const sortedItems = sortMediaItems(items, sortBy)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const res = await fetchGenres()
        const list = Array.isArray(res?.data?.data) ? res.data.data : []
        if (!cancelled) setGenres(list.slice(0, 15))
      } catch {
        if (!cancelled) setGenres([])
      }
    }
    load()
    return () => { cancelled = true }
  }, [fetchGenres])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = selectedGenre
          ? await fetchByGenre(selectedGenre)
          : await fetchDefault()
        const list = Array.isArray(res?.data?.data) ? res.data.data : []
        if (!cancelled) setItems(list.length > 0 ? list : selectedGenre ? [] : fallback)
      } catch (err) {
        if (!cancelled) {
          setItems(selectedGenre ? [] : fallback)
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [selectedGenre, fetchDefault, fetchByGenre, fallback])

  return { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, error }
}

export default useJikanPage
