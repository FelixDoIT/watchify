import { useState, useEffect } from 'react'
import MediaGrid from '../../components/media/MediaGrid'
import FilterBar from '../../components/filter/FilterBar'
import SortBar from '../../components/filter/SortBar'
import TabBar from '../../components/common/TabBar'
import { getPopularMovies, getTopRatedMovies, getMoviesByGenre, getMovieGenres, getPopularTV, getTVGenres } from '../../services/tmdbApi'
import { MEDIA_TYPES } from '../../constants'
import { sortMediaItems } from '../../utils'

const MOVIE_TABS = [
  { label: '🎬 Movies', value: 'movie' },
  { label: '📺 TV Shows', value: 'tv' },
]

const Movies = () => {
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [tab, setTab] = useState('movie')
  const [sortBy, setSortBy] = useState('rating')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const sortedMovies = sortMediaItems(movies, sortBy)

  const handleTabChange = (value) => { setTab(value); setSelectedGenre(null) }

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const res = tab === 'movie' ? await getMovieGenres() : await getTVGenres()
        if (!cancelled) setGenres(res.data.genres)
      } catch (err) { console.error(err) }
    }
    load()
    return () => { cancelled = true }
  }, [tab])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        let results
        if (selectedGenre) {
          const res = await getMoviesByGenre(selectedGenre)
          results = res.data.results
        } else if (tab === 'movie') {
          const [pop, top] = await Promise.all([getPopularMovies(), getTopRatedMovies()])
          const merged = [...pop.data.results, ...top.data.results]
          results = merged.filter((item, i, arr) => arr.findIndex(c => c.id === item.id) === i)
        } else {
          const res = await getPopularTV()
          results = res.data.results
        }
        if (!cancelled) setMovies(results)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [selectedGenre, tab])

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-1 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Movies and TV Shows</h1>
      <p className="mb-5 text-sm text-slate-300">Popular and top-rated picks with quick genre slicing.</p>
      <TabBar tabs={MOVIE_TABS} activeValue={tab} onChange={handleTabChange} />
      <SortBar value={sortBy} onChange={setSortBy} />
      <FilterBar filters={genres} selected={selectedGenre} onSelect={setSelectedGenre} />
      <MediaGrid items={sortedMovies} type={tab === 'movie' ? MEDIA_TYPES.MOVIE : MEDIA_TYPES.TV} loading={loading} error={error} />
    </div>
  )
}

export default Movies