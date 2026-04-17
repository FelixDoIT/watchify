import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal, Badge, Button } from 'react-bootstrap'
import { PREVIEW_EVENT } from '../../utils'

const QuickPreviewModal = () => {
  const [show, setShow] = useState(false)
  const [data, setData] = useState(null)

  useEffect(() => {
    const handler = (e) => { setData(e.detail); setShow(true) }
    window.addEventListener(PREVIEW_EVENT, handler)
    return () => window.removeEventListener(PREVIEW_EVENT, handler)
  }, [])

  const handleClose = () => setShow(false)

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="border-bottom-0 pb-1">
        <Modal.Title className="fw-bold fs-5">{data?.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="pt-1">
        <div className="d-flex gap-3">
          <img
            src={data?.image || '/placeholder.svg'}
            alt={data?.title}
            onError={e => { e.target.onerror = null; e.target.src = '/placeholder.svg' }}
            className="rounded-3 flex-shrink-0"
            style={{ width: 90, aspectRatio: '2/3', objectFit: 'cover' }}
          />
          <div className="flex-fill min-w-0">
            <div className="d-flex flex-wrap gap-1 mb-2">
              <Badge bg="warning">⭐ {data?.score}</Badge>
              <Badge bg="secondary">📅 {data?.year}</Badge>
              <Badge bg="info" className="text-dark">🎭 {data?.typeLabel}</Badge>
            </div>
            <p className="small text-body-secondary mb-0" style={{ lineHeight: 1.6 }}>
              {data?.synopsis || 'No description available.'}
            </p>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="border-top-0 pt-1">
        <Button variant="outline-secondary" size="sm" className="rounded-pill" onClick={handleClose}>
          Close
        </Button>
        <Button
          as={Link}
          to={data ? `/detail/${data.type}/${data.id}` : '#'}
          size="sm"
          className="btn-gradient rounded-pill"
          onClick={handleClose}
        >
          View Details →
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default QuickPreviewModal
