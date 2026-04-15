import MediaGrid from '../../components/media/MediaGrid'
import SearchBar from '../../components/common/SearchBar'
import { getTrendingAnime } from '../../services/jikanApi'
import { getTrendingMovies, getTrendingTV } from '../../services/tmdbApi'
import { MEDIA_TYPES } from '../../constants'
import { FALLBACK_ANIME } from '../../constants/fallbackJikan'
import useFetch from '../../hooks/useFetch'

// Module-level stable refs — no useCallback needed
const Home = () => {
  const { data: animeData, loading: loadingAnime, error: animeError } = useFetch(getTrendingAnime)
  const { data: moviesData, loading: loadingMovies, error: moviesError } = useFetch(getTrendingMovies)
  const { data: tvData, loading: loadingTV, error: tvError } = useFetch(getTrendingTV)

  const rawAnime = Array.isArray(animeData?.data) ? animeData.data : []
  const trendingAnime = (rawAnime.length > 0 ? rawAnime : FALLBACK_ANIME).slice(0, 10)
  const trendingMovies = (moviesData?.results ?? []).slice(0, 10)
  const trendingTV = (tvData?.results ?? []).slice(0, 10)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="text-center mb-12 md:mb-14">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
          Find Your Next{' '}
          <span className="bg-gradient-to-r from-teal-300 to-orange-300 bg-clip-text text-transparent">
            Screen Obsession
          </span>
        </h1>
        <p className="mx-auto mb-6 max-w-2xl text-sm text-slate-300 sm:text-base">
          Discover anime, manga, movies &amp; TV shows all in one place
        </p>
        <div className="flex justify-center">
          <SearchBar />
        </div>
      </div>

      <MediaGrid title="🔥 Trending Anime" items={trendingAnime} type={MEDIA_TYPES.ANIME} loading={loadingAnime} error={rawAnime.length > 0 ? animeError : null} showEmptyState={false} />
      <MediaGrid title="🎬 Trending Movies" items={trendingMovies} type={MEDIA_TYPES.MOVIE} loading={loadingMovies} error={moviesError} showEmptyState={false} />
      <MediaGrid title="📺 Trending TV Shows" items={trendingTV} type={MEDIA_TYPES.TV} loading={loadingTV} error={tvError} showEmptyState={false} />
    </div>
  )
}

export default Home