import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import MediaGrid from '../../components/media/MediaGrid'
import SortBar from '../../components/filter/SortBar'
import ChipBar from '../../components/common/ChipBar'
import { searchAnime, searchManga } from '../../services/jikanApi'
import { searchMovies, searchTV } from '../../services/tmdbApi'
import { MEDIA_TYPES, MEDIA_TABS } from '../../constants'
import { sortMediaItems } from '../../utils'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [tab, setTab] = useState(MEDIA_TYPES.ANIME)
  const [sortBy, setSortBy] = useState('rating')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const sortedResults = sortMediaItems(results, sortBy)

  useEffect(() => {
    setResults([])
  }, [tab])

  useEffect(() => {
    if (!query) return
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        let res
        if (tab === MEDIA_TYPES.ANIME) res = await searchAnime(query)
        else if (tab === MEDIA_TYPES.MANGA) res = await searchManga(query)
        else if (tab === MEDIA_TYPES.MOVIE) res = await searchMovies(query)
        else res = await searchTV(query)

        if (!cancelled) {
          setResults(
            tab === MEDIA_TYPES.ANIME || tab === MEDIA_TYPES.MANGA
              ? res.data.data ?? []
              : res.data.results ?? []
          )
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [query, tab])

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Search Results</h1>
      <p className="mb-5 text-sm text-slate-300">
        Query: <span className="text-teal-300 font-semibold">"{query}"</span>
      </p>
      <ChipBar items={MEDIA_TABS} activeValue={tab} onChange={setTab} className="my-6" />
      <SortBar value={sortBy} onChange={setSortBy} />
      <MediaGrid items={sortedResults} type={tab} loading={loading} error={error} />
    </div>
  )
}

export default Search