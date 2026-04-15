import useJikanPage from '../../hooks/useJikanPage'
import MediaGrid from '../../components/media/MediaGrid'
import FilterBar from '../../components/filter/FilterBar'
import SortBar from '../../components/filter/SortBar'
import { getTrendingManga, getMangaByGenre, getMangaGenres } from '../../services/jikanApi'
import { MEDIA_TYPES } from '../../constants'
import { FALLBACK_MANGA } from '../../constants/fallbackJikan'

const Manga = () => {
  const { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, error } =
    useJikanPage({ fetchDefault: getTrendingManga, fetchByGenre: getMangaByGenre, fetchGenres: getMangaGenres, fallback: FALLBACK_MANGA })

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-1 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Manga Library</h1>
      <p className="mb-5 text-sm text-slate-300">Track trending series and discover by genre.</p>
      <SortBar value={sortBy} onChange={setSortBy} />
      <FilterBar filters={genres} selected={selectedGenre} onSelect={setSelectedGenre} />
      {!selectedGenre && error && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-amber-300/25 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
          <span>⚠️</span>
          <span>Jikan is currently unavailable — showing offline fallback data.</span>
        </div>
      )}
      <MediaGrid items={sortedItems} type={MEDIA_TYPES.MANGA} loading={loading} error={selectedGenre ? error : null} />
    </div>
  )
}

export default Manga