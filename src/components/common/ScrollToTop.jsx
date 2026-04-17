import { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <Button
      variant="secondary"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="rounded-circle position-fixed shadow d-flex align-items-center justify-content-center p-0"
      style={{ bottom: '1.5rem', right: '1.5rem', zIndex: 1050, width: 44, height: 44, fontSize: 18 }}
    >
      ↑
    </Button>
  )
}

export default ScrollToTop

