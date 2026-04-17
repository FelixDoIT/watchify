import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import MediaCard from '../../components/media/MediaCard'
import SortBar from '../../components/filter/SortBar'
import ChipBar from '../../components/common/ChipBar'
import useBookmark from '../../hooks/useBookmark'
import { MEDIA_TYPES, MEDIA_TABS } from '../../constants'
import { sortMediaItems } from '../../utils'

const BOOKMARK_TABS = [{ label: 'All', value: 'all' }, ...MEDIA_TABS]

const Bookmarks = () => {
  const { bookmarks } = useBookmark()
  const [tab, setTab] = useState('all')
  const [sortBy, setSortBy] = useState('rating')

  const filtered = tab === 'all' ? bookmarks : bookmarks.filter(b => b.type === tab)
  const sortedFiltered = sortMediaItems(filtered, sortBy)

  return (
    <Container fluid="xl" className="py-4 py-md-5">
      <h1 className="fw-bold mb-1">Bookmarks</h1>
      <p className="text-body-secondary small mb-4">Your saved watchlist across anime, manga, and cinema.</p>
      <ChipBar items={BOOKMARK_TABS} activeValue={tab} onChange={setTab} />
      <SortBar value={sortBy} onChange={setSortBy} />
      {sortedFiltered.length === 0 ? (
        <div className="text-center py-5 border rounded-3 bg-body-secondary">
          <p className="display-5 mb-3">🔖</p>
          <p className="fs-5 mb-2">No bookmarks yet!</p>
          <Link to="/" className="text-info fw-semibold">Browse content</Link>
        </div>
      ) : (
        <Row xs={2} sm={3} md={4} lg={5} className="g-3">
          {sortedFiltered.map(item => (
            <Col key={`${item.type}-${item.id}`}>
              <MediaCard item={item} type={item.type} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default Bookmarks
