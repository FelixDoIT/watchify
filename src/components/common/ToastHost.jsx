import { useEffect, useState } from 'react'
import { TOAST_EVENT } from '../../utils/toast'

const ToastHost = () => {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    let timeoutId

    const handleToast = (event) => {
      const { message, type } = event.detail || {}
      if (!message) return

      setToast({ message, type: type || 'info' })

      if (timeoutId) {
        clearTimeout(timeoutId)
      }

      timeoutId = setTimeout(() => {
        setToast(null)
      }, 1800)
    }

    window.addEventListener(TOAST_EVENT, handleToast)

    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast)
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [])

  if (!toast) return null

  const toneClass = toast.type === 'success'
    ? 'border-teal-300/40 bg-teal-500/15 text-teal-100'
    : 'border-slate-300/30 bg-slate-900/90 text-slate-100'

  return (
    <div className="pointer-events-none fixed top-20 right-4 z-50 sm:right-6">
      <div className={`rounded-xl border px-4 py-2 text-sm font-semibold shadow-lg shadow-black/30 backdrop-blur ${toneClass}`}>
        {toast.message}
      </div>
    </div>
  )
}

export default ToastHost
