import { Container, Alert, Button } from 'react-bootstrap'
import useJikanPage from '../../hooks/useJikanPage'
import MediaGrid from '../media/MediaGrid'
import ChipBar from './ChipBar'
import SortBar from '../filter/SortBar'

const JikanPage = ({ title, subtitle, mediaType, fetchDefault, fetchByGenre, fetchGenres, fallback }) => {
  const { sortedItems, genres, selectedGenre, setSelectedGenre, sortBy, setSortBy, loading, loadingMore, hasMore, loadMore, error } =
    useJikanPage({ fetchDefault, fetchByGenre, fetchGenres, fallback })
  const genreItems = genres.map(genre => ({ label: genre.name, value: genre.mal_id || genre.id }))

  return (
    <Container fluid="xl" className="py-4 py-md-5">
      <h1 className="fw-bold mb-1">{title}</h1>
      <p className="text-body-secondary small mb-4">{subtitle}</p>
      <SortBar value={sortBy} onChange={setSortBy} />
      <ChipBar items={genreItems} activeValue={selectedGenre} onChange={setSelectedGenre} allLabel="All" className="mb-4 gap-2" />
      {!selectedGenre && error && (
        <Alert variant="warning" className="d-flex align-items-center gap-2 py-2 mb-4">
          <span>⚠️</span>
          <span className="small">Jikan is currently unavailable — showing offline fallback data.</span>
        </Alert>
      )}
      <MediaGrid items={sortedItems} type={mediaType} loading={loading} error={selectedGenre ? error : null} />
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
    </Container>
  )
}

export default JikanPage

