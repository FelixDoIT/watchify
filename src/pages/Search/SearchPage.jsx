import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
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
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Search Results</h1>
      <p className="mb-5 text-sm text-slate-300">
        Query: <span className="text-teal-300 font-semibold">"{query}"</span>
      </p>
      <ChipBar items={MEDIA_TABS} activeValue={tab} onChange={setTab} className="my-6" />
      <SortBar value={sortBy} onChange={setSortBy} />
      {!query ? (
        <div className="rounded-2xl border border-slate-300/20 bg-slate-900/65 px-4 py-16 text-center text-slate-300">
          <p className="text-4xl mb-3">🔍</p>
          <p>Enter a search term to find anime, manga, movies or TV shows.</p>
        </div>
      ) : (
        <>
          <MediaGrid items={sortedResults} type={tab} loading={loading} error={error} />
          {hasMore && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={loadMore}
                disabled={loadingMore}
                className="rounded-full border border-slate-300/20 bg-slate-900/70 px-6 py-2 text-sm font-semibold text-slate-300 transition hover:border-teal-300/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingMore ? 'Loading…' : 'Load More'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Search