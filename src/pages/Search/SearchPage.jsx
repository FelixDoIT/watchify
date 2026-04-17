import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container, Button } from 'react-bootstrap'
import MediaGrid from '../../components/media/MediaGrid'
import SortBar from '../../components/filter/SortBar'
import ChipBar from '../../components/common/ChipBar'
import { searchAnime, searchManga } from '../../services/jikanApi'
import { searchMovies, searchTV } from '../../services/tmdbApi'
import { MEDIA_TYPES, MEDIA_TABS } from '../../constants'
import { sortMediaItems } from '../../utils'

const doSearch = async (query, tab, page) => {
  let res
  if (tab === MEDIA_TYPES.ANIME) res = await searchAnime(query, page)
  else if (tab === MEDIA_TYPES.MANGA) res = await searchManga(query, page)
  else if (tab === MEDIA_TYPES.MOVIE) res = await searchMovies(query, page)
  else res = await searchTV(query, page)
  const isJikan = tab === MEDIA_TYPES.ANIME || tab === MEDIA_TYPES.MANGA
  if (isJikan) {
    return { list: res.data.data ?? [], hasMore: res.data.pagination?.has_next_page ?? false }
  }
  return { list: res.data.results ?? [], hasMore: (res.data.page ?? 1) < (res.data.total_pages ?? 1) }
}

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [tab, setTab] = useState(MEDIA_TYPES.ANIME)
  const [sortBy, setSortBy] = useState('rating')
  const [results, setResults] = useState([])
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const nextPageRef = useRef(2)

  const sortedResults = sortMediaItems(results, sortBy)

  // Reset and fetch page 1 whenever query or tab changes
  useEffect(() => {
    if (!query) { setResults([]); setHasMore(false); return }
    let cancelled = false
    nextPageRef.current = 2
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        const { list, hasMore: more } = await doSearch(query, tab, 1)
        if (!cancelled) { setResults(list); setHasMore(more) }
      } catch (err) {
        if (!cancelled) { setError(err.message); setResults([]) }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [query, tab])

  const loadMore = async () => {
    if (loadingMore) return
    const page = nextPageRef.current
    try {
      setLoadingMore(true)
      const { list, hasMore: more } = await doSearch(query, tab, page)
      setResults(prev => [...prev, ...list])
      setHasMore(more)
      nextPageRef.current = page + 1
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingMore(false)
    }
  }

  return (
    <Container fluid="xl" className="py-4 py-md-5">
      <h1 className="fw-bold mb-2">Search Results</h1>
      <p className="text-body-secondary small mb-4">
        Query: <span className="text-info fw-semibold">&quot;{query}&quot;</span>
      </p>
      <ChipBar items={MEDIA_TABS} activeValue={tab} onChange={setTab} className="my-4" />
      <SortBar value={sortBy} onChange={setSortBy} />
      {!query ? (
        <div className="text-center py-5 border rounded-3 bg-body-secondary">
          <p className="fs-1 mb-2">🔍</p>
          <p className="text-body-secondary mb-0">Enter a search term to find anime, manga, movies or TV shows.</p>
        </div>
      ) : (
        <>
          <MediaGrid items={sortedResults} type={tab} loading={loading} error={error} />
          {hasMore && (
            <div className="text-center mt-4">
              <Button
                variant="outline-secondary"
                className="rounded-pill px-5"
                onClick={loadMore}
                disabled={loadingMore}
              >
                {loadingMore ? 'Loading…' : 'Load More'}
              </Button>
            </div>
          )}
        </>
      )}
    </Container>
  )
}

export default Search