import { useState } from 'react'
import { Container, Button } from 'react-bootstrap'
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
    <Container fluid="xl" className="py-4 py-md-5">
      <h1 className="fw-bold mb-1">Movies and TV Shows</h1>
      <p className="text-body-secondary small mb-4">Popular and top-rated picks with quick genre slicing.</p>
      <ChipBar items={MOVIE_TABS} activeValue={tab} onChange={handleTabChange} />
      <SortBar value={sortBy} onChange={setSortBy} />
      <ChipBar items={genreItems} activeValue={selectedGenre} onChange={setSelectedGenre} allLabel="All" className="mb-4 gap-2" />
      <MediaGrid items={sortedItems} type={tab === 'movie' ? MEDIA_TYPES.MOVIE : MEDIA_TYPES.TV} loading={loading} error={error} />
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

export default Movies
