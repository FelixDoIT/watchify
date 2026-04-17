import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'

const NotFoundPage = () => (
  <div className="d-flex flex-column align-items-center justify-content-center text-center px-4" style={{ minHeight: '70vh' }}>
    <p className="display-1 fw-bold text-info">404</p>
    <h1 className="fs-3 fw-bold mb-3">Page Not Found</h1>
    <p className="text-body-secondary mb-4" style={{ maxWidth: 400 }}>
      Looks like this page wandered into another dimension. Let&apos;s get you back.
    </p>
    <Button as={Link} to="/" className="btn-gradient rounded-pill px-5 py-2">
      ← Back to Home
    </Button>
  </div>
)

export default NotFoundPage

