import MediaCard from './MediaCard'
import Spinner from '../common/Spinner'

const MediaGrid = ({ title, items, type, loading, error, showEmptyState = true }) => {
  if (loading) return <Spinner />

  if (error) return (
    <div className="rounded-2xl border border-rose-300/35 bg-rose-500/10 px-4 py-16 text-center text-rose-200">
      <p className="text-4xl mb-3">😵</p>
      <p>{error}</p>
    </div>
  )

  if (!items || items.length === 0) {
    if (!showEmptyState) return null
    return (
      <div className="rounded-2xl border border-slate-300/20 bg-slate-900/65 px-4 py-16 text-center text-slate-300">
        <p className="text-4xl mb-3">😕</p>
        <p>No results found!</p>
      </div>
    )
  }

  const seenIds = new Set()
  const uniqueItems = items.filter((item, index) => {
    const id = item?.mal_id ?? item?.id ?? `fallback-${index}`
    const normalizedId = String(id)
    if (seenIds.has(normalizedId)) return false
    seenIds.add(normalizedId)
    return true
  })

  return (
    <section className="mb-10">
      {title && (
        <h2 className="mb-3 text-xl font-bold tracking-tight text-slate-100">{title}</h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {uniqueItems.map((item, index) => (
          <MediaCard
            key={`${type}-${item.mal_id ?? item.id ?? index}`}
            item={item}
            type={type}
          />
        ))}
      </div>
    </section>
  )
}

export default MediaGrid