const sortOptions = [
  { value: 'rating', label: 'Rating' },
  { value: 'year', label: 'Release Year' },
]

const SortBar = ({ value, onChange }) => {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="text-sm font-semibold text-slate-300">Sort by:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-slate-300/20 bg-slate-900/70 px-3 py-2 text-sm font-semibold text-slate-200 outline-none transition focus:border-teal-300/60"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SortBar
