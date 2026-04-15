import { useState, useEffect } from 'react'

const BOOKMARKS_KEY = 'watchify-bookmarks'
const BOOKMARKS_SYNC_EVENT = 'watchify-bookmarks-sync'

const readBookmarks = () => {
  try {
    const stored = localStorage.getItem(BOOKMARKS_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const persistBookmarks = (nextBookmarks) => {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(nextBookmarks))
  window.dispatchEvent(new Event(BOOKMARKS_SYNC_EVENT))
}

const useBookmark = () => {
  const [bookmarks, setBookmarks] = useState(readBookmarks)

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key && event.key !== BOOKMARKS_KEY) return
      setBookmarks(readBookmarks())
    }

    const handleInternalSync = () => {
      setBookmarks(readBookmarks())
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener(BOOKMARKS_SYNC_EVENT, handleInternalSync)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener(BOOKMARKS_SYNC_EVENT, handleInternalSync)
    }
  }, [])

  // Fix #5: side-effects (localStorage + event) moved OUTSIDE setState updater
  // to avoid double-invocation in React StrictMode.
  const addBookmark = (item) => {
    const current = readBookmarks()
    const exists = current.find(b => b.id === item.id && b.type === item.type)
    if (exists) return

    const nextBookmarks = [...current, item]
    persistBookmarks(nextBookmarks)
    setBookmarks(nextBookmarks)
  }

  const removeBookmark = (id, type) => {
    const current = readBookmarks()
    const nextBookmarks = current.filter(b => !(b.id === id && b.type === type))
    persistBookmarks(nextBookmarks)
    setBookmarks(nextBookmarks)
  }

  const isBookmarked = (id, type) => {
    return bookmarks.some(b => b.id === id && b.type === type)
  }

  return { bookmarks, addBookmark, removeBookmark, isBookmarked }
}

export default useBookmark