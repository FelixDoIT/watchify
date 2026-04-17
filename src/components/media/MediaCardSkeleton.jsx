import { Card } from 'react-bootstrap'

const MediaCardSkeleton = () => (
  <Card className="border overflow-hidden skeleton-pulse h-100">
    <div className="skeleton-block" style={{ aspectRatio: '2/3' }} />
    <Card.Body className="p-2">
      <div className="skeleton-block rounded mb-2" style={{ height: 14, width: '75%' }} />
      <div className="d-flex justify-content-between">
        <div className="skeleton-block rounded" style={{ height: 12, width: 38 }} />
        <div className="skeleton-block rounded" style={{ height: 12, width: 38 }} />
      </div>
    </Card.Body>
  </Card>
)

export default MediaCardSkeleton

