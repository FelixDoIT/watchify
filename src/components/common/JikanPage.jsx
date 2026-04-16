import useJikanPage from '../../hooks/useJikanPage'
import MediaGrid from '../media/MediaGrid'
import ChipBar from './ChipBar'
import SortBar from '../filter/SortBar'

const JikanPage = ({ title, subtitle, mediaType, fetchDefault, fetchByGenre, fetchGenres, fallback }) => {
  const { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, loadingMore, hasMore, loadMore, error } =
    useJikanPage({ fetchDefault, fetchByGenre, fetchGenres, fallback })
  const genreItems = genres.map(genre => ({ label: genre.name, value: genre.mal_id || genre.id }))

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-1 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">{title}</h1>
      <p className="mb-5 text-sm text-slate-300">{subtitle}</p>
      <SortBar value={sortBy} onChange={setSortBy} />
      <ChipBar items={genreItems} activeValue={selectedGenre} onChange={setSelectedGenre} allLabel="All" className="mb-6 gap-2" />
      {!selectedGenre && error && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-amber-300/25 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
          <span>⚠️</span>
          <span>Jikan is currently unavailable — showing offline fallback data.</span>
        </div>
      )}
      <MediaGrid items={sortedItems} type={mediaType} loading={loading} error={selectedGenre ? error : null} />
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

export default JikanPage
