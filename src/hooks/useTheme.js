import { useEffect, useState } from 'react'

const STORAGE_KEY = 'watchify-theme'

export default function useTheme() {
  const [dark, setDark] = useState(() =>
    document.documentElement.getAttribute('data-bs-theme') === 'dark'
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light')
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  }, [dark])

  return { dark, toggle: () => setDark(d => !d) }
}

