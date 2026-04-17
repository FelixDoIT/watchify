import { Container, Row, Col } from 'react-bootstrap'
import MediaGrid from '../../components/media/MediaGrid'
import MediaCard from '../../components/media/MediaCard'
import SearchBar from '../../components/common/SearchBar'
import { getTrendingAnime } from '../../services/jikanApi'
import { getTrendingMovies, getTrendingTV } from '../../services/tmdbApi'
import { MEDIA_TYPES } from '../../constants'
import { FALLBACK_ANIME } from '../../constants/fallbackJikan'
import useFetch from '../../hooks/useFetch'
import useRecentlyViewed from '../../hooks/useRecentlyViewed'

const Home = () => {
  const { data: animeData, loading: loadingAnime, error: animeError } = useFetch(getTrendingAnime)
  const { data: moviesData, loading: loadingMovies, error: moviesError } = useFetch(getTrendingMovies)
  const { data: tvData, loading: loadingTV, error: tvError } = useFetch(getTrendingTV)
  const { recentlyViewed } = useRecentlyViewed()

  const rawAnime = Array.isArray(animeData?.data) ? animeData.data : []
  const trendingAnime = (rawAnime.length > 0 ? rawAnime : FALLBACK_ANIME).slice(0, 10)
  const trendingMovies = (moviesData?.results ?? []).slice(0, 10)
  const trendingTV = (tvData?.results ?? []).slice(0, 10)

  return (
    <Container fluid="xl" className="py-4 py-md-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">
          Find Your Next{' '}
          <span className="text-gradient">Screen Obsession</span>
        </h1>
        <p className="lead text-body-secondary mx-auto mb-4" style={{ maxWidth: 560 }}>
          Discover anime, manga, movies &amp; TV shows all in one place
        </p>
        <div className="d-flex justify-content-center">
          <SearchBar />
        </div>
      </div>

      <MediaGrid title="Trending Anime" items={trendingAnime} type={MEDIA_TYPES.ANIME} loading={loadingAnime} error={rawAnime.length > 0 ? animeError : null} showEmptyState={false} />
      <MediaGrid title="Trending Movies" items={trendingMovies} type={MEDIA_TYPES.MOVIE} loading={loadingMovies} error={moviesError} showEmptyState={false} />
      <MediaGrid title="Trending TV Shows" items={trendingTV} type={MEDIA_TYPES.TV} loading={loadingTV} error={tvError} showEmptyState={false} />

      {recentlyViewed.length > 0 && (
        <section className="mb-5">
          <h2 className="section-heading mb-3">Recently Viewed</h2>
          <Row xs={2} sm={3} md={4} lg={5} className="g-3">
            {recentlyViewed.map(item => (
              <Col key={`${item.type}-${item.id}`}>
                <MediaCard item={item} type={item.type} />
              </Col>
            ))}
          </Row>
        </section>
      )}
    </Container>
  )
}

export default Home
