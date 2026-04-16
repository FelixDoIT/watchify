import { useState } from 'react'
import MediaGrid from '../../components/media/MediaGrid'
import SortBar from '../../components/filter/SortBar'
import ChipBar from '../../components/common/ChipBar'
import useTMDBPage from '../../hooks/useTMDBPage'
import { MEDIA_TYPES } from '../../constants'

const MOVIE_TABS = [
  { label: '🎬 Movies', value: 'movie' },
  { label: '📺 TV Shows', value: 'tv' },
]

const Movies = () => {
  const [tab, setTab] = useState('movie')
  const { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, loadingMore, hasMore, loadMore, error } = useTMDBPage({ tab })

  const handleTabChange = (value) => { setTab(value); setSelectedGenre(null) }
  const genreItems = genres.map(genre => ({ label: genre.name, value: genre.id || genre.mal_id }))

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-1 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Movies and TV Shows</h1>
      <p className="mb-5 text-sm text-slate-300">Popular and top-rated picks with quick genre slicing.</p>
      <ChipBar items={MOVIE_TABS} activeValue={tab} onChange={handleTabChange} />
      <SortBar value={sortBy} onChange={setSortBy} />
      <ChipBar items={genreItems} activeValue={selectedGenre} onChange={setSelectedGenre} allLabel="All" className="mb-6 gap-2" />
      <MediaGrid items={sortedItems} type={tab === 'movie' ? MEDIA_TYPES.MOVIE : MEDIA_TYPES.TV} loading={loading} error={error} />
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
    </div>
  )
}

export default Movies