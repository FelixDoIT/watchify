import { Row, Col, Alert } from 'react-bootstrap'
import MediaCard from './MediaCard'
import MediaCardSkeleton from './MediaCardSkeleton'

const MediaGrid = ({ title, items, type, loading, error, showEmptyState = true, skeletonCount = 10 }) => {
  if (loading) return (
    <section className="mb-5">
      {title && <h2 className="section-heading mb-3">{title}</h2>}
      <Row xs={2} sm={3} md={4} lg={5} className="g-3">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <Col key={i}><MediaCardSkeleton /></Col>
        ))}
      </Row>
    </section>
  )

  if (error) return (
    <Alert variant="danger" className="text-center py-5 rounded-3">
      <p className="fs-1 mb-2">😵</p>
      <p className="mb-0">{error}</p>
    </Alert>
  )

  if (!items || items.length === 0) {
    if (!showEmptyState) return null
    return (
      <div className="text-center py-5 border rounded-3 bg-body-secondary">
        <p className="fs-1 mb-2">😕</p>
        <p className="text-body-secondary mb-0">No results found!</p>
      </div>
    )
  }

  const seenIds = new Set()
  const uniqueItems = items.filter((item, index) => {
    const id = item?.mal_id ?? item?.id ?? `fallback-${index}`
    const normalizedId = String(id)
    if (seenIds.has(normalizedId)) return false
    seenIds.add(normalizedId)
    return true
  })

  return (
    <section className="mb-5">
      {title && <h2 className="section-heading mb-3">{title}</h2>}
      <Row xs={2} sm={3} md={4} lg={5} className="g-3">
        {uniqueItems.map((item, index) => (
          <Col key={`${type}-${item.mal_id ?? item.id ?? index}`}>
            <MediaCard item={item} type={type} />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default MediaGrid
