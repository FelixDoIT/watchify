import useJikanPage from '../../hooks/useJikanPage'
import MediaGrid from '../../components/media/MediaGrid'
import ChipBar from '../../components/common/ChipBar'
import SortBar from '../../components/filter/SortBar'
import { getTrendingManga, getMangaByGenre, getMangaGenres } from '../../services/jikanApi'
import { MEDIA_TYPES } from '../../constants'
import { FALLBACK_MANGA } from '../../constants/fallbackJikan'

const Manga = () => {
  const { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, error } =
    useJikanPage({ fetchDefault: getTrendingManga, fetchByGenre: getMangaByGenre, fetchGenres: getMangaGenres, fallback: FALLBACK_MANGA })
  const genreItems = genres.map(genre => ({ label: genre.name, value: genre.mal_id || genre.id }))

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-1 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Manga Library</h1>
      <p className="mb-5 text-sm text-slate-300">Track trending series and discover by genre.</p>
      <SortBar value={sortBy} onChange={setSortBy} />
      <ChipBar items={genreItems} activeValue={selectedGenre} onChange={setSelectedGenre} allLabel="All" className="mb-6 gap-2" />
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