import { useState, useEffect, useCallback } from 'react'
import { sortMediaItems } from '../utils'

/**
 * Shared state logic for Jikan-powered pages (Anime, Manga).
 * Handles genres fetch, genre filter, sort, pagination, and offline fallback.
 */
const useJikanPage = ({ fetchDefault, fetchByGenre, fetchGenres, fallback = [] }) => {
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

  // Wraps genre setter to atomically reset page + items
  const setSelectedGenre = useCallback((genre) => {
    setSelectedGenreState(genre)
    setPage(1)
    setItems([])
  }, [])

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
    const isFirstPage = page === 1
    const load = async () => {
      try {
        if (isFirstPage) { setLoading(true); setError(null) }
        else setLoadingMore(true)
        const res = selectedGenre
          ? await fetchByGenre(selectedGenre, page)
          : await fetchDefault(page)
        const list = Array.isArray(res?.data?.data) ? res.data.data : []
        const hasNextPage = res?.data?.pagination?.has_next_page ?? false
        if (!cancelled) {
          setHasMore(hasNextPage)
          if (isFirstPage) {
            setItems(list.length > 0 ? list : selectedGenre ? [] : fallback)
          } else {
            setItems(prev => [...prev, ...list])
          }
        }
      } catch (err) {
        if (!cancelled) {
          if (isFirstPage) setItems(selectedGenre ? [] : fallback)
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!cancelled) {
          if (isFirstPage) setLoading(false)
          else setLoadingMore(false)
        }
      }
    }
    load()
    return () => { cancelled = true }
  }, [selectedGenre, page, fetchDefault, fetchByGenre, fallback])

  const loadMore = useCallback(() => setPage(prev => prev + 1), [])

  return { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, loadingMore, hasMore, loadMore, error }
}

export default useJikanPage
