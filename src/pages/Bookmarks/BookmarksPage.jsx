import { useState } from 'react'
import { Link } from 'react-router-dom'
import MediaCard from '../../components/media/MediaCard'
import SortBar from '../../components/filter/SortBar'
import ChipBar from '../../components/common/ChipBar'
import useBookmark from '../../hooks/useBookmark'
import { MEDIA_TYPES, MEDIA_TABS } from '../../constants'
import { sortMediaItems } from '../../utils'

const BOOKMARK_TABS = [{ label: 'All', value: 'all' }, ...MEDIA_TABS]

const Bookmarks = () => {
  const { bookmarks } = useBookmark()
  const [tab, setTab] = useState('all')
  const [sortBy, setSortBy] = useState('rating')

  const filtered = tab === 'all' ? bookmarks : bookmarks.filter(b => b.type === tab)
  const sortedFiltered = sortMediaItems(filtered, sortBy)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-1 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">Bookmarks</h1>
      <p className="mb-5 text-sm text-slate-300">Your saved watchlist across anime, manga, and cinema.</p>
      <ChipBar items={BOOKMARK_TABS} activeValue={tab} onChange={setTab} />
      <SortBar value={sortBy} onChange={setSortBy} />
      {sortedFiltered.length === 0 ? (
        <div className="rounded-2xl border border-slate-300/20 bg-slate-900/65 py-16 text-center text-slate-300">
          <p className="text-5xl mb-4">🔖</p>
          <p className="text-lg">No bookmarks yet!</p>
          <Link to="/" className="text-teal-300 hover:underline mt-2 inline-block font-semibold">
            Browse content
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {sortedFiltered.map(item => (
            <MediaCard key={`${item.type}-${item.id}`} item={item} type={item.type} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Bookmarks