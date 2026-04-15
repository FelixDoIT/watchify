import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SearchBar = ({ placeholder = 'Search anime, manga, movies...' }) => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setQuery('')
  }

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-slate-300/20 bg-slate-900/70 p-2 shadow-xl shadow-black/25 backdrop-blur">
      <span className="pl-2 text-teal-300">
        🔍
      </span>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent px-1 py-2 text-slate-100 placeholder:text-slate-400 focus:outline-none"
      />
      <button type="submit" className="rounded-xl bg-linear-to-r from-teal-300 to-orange-300 px-3 py-2 text-sm font-bold text-slate-900 transition hover:brightness-110">Search</button>
    </form>
  )
}

export default SearchBar