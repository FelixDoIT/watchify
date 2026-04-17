import { useEffect, useState } from 'react'
import { Toast, ToastContainer } from 'react-bootstrap'
import { TOAST_EVENT } from '../../utils'

const ToastHost = () => {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    let timeoutId
    const handleToast = (event) => {
      const { message, type } = event.detail || {}
      if (!message) return
      setToast({ message, type: type || 'info' })
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => setToast(null), 1800)
    }
    window.addEventListener(TOAST_EVENT, handleToast)
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  return (
    <ToastContainer position="top-end" className="p-3" style={{ zIndex: 9999, marginTop: '4.5rem' }}>
      <Toast show={!!toast} bg={toast?.type === 'success' ? 'success' : 'secondary'}>
        <Toast.Body className="fw-semibold text-white">{toast?.message}</Toast.Body>
      </Toast>
    </ToastContainer>
  )
}

export default ToastHost

