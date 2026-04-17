import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const SearchBar = ({ placeholder = 'Search anime, manga, movies...' }) => {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()
  const inputRef = useRef(null)

  const handleSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setQuery('')
    inputRef.current?.blur()
  }

  return (
    <form onSubmit={handleSearch} className="search-bar-wrap w-100" style={{ maxWidth: 620 }}>
      <div className={`search-bar-inner d-flex align-items-center gap-2 ${focused ? 'search-bar-focused' : ''}`}>
        <span className="search-bar-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="search-bar-input flex-fill"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search-bar-clear"
            onClick={() => { setQuery(''); inputRef.current?.focus() }}
            aria-label="Clear"
          >
            ×
          </button>
        )}
        <button type="submit" className="search-bar-btn btn-gradient">
          Search
        </button>
      </div>
    </form>
  )
}

export default SearchBar
