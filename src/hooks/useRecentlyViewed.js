import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'watchify-recently-viewed'
const MAX_ITEMS = 10

export default function useRecentlyViewed() {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })

  const addRecentlyViewed = useCallback((item) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(i => !(i.id === item.id && i.type === item.type))
      const next = [item, ...filtered].slice(0, MAX_ITEMS)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { recentlyViewed, addRecentlyViewed }
}
