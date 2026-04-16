import { TAB_BASE, TAB_ACTIVE } from '../../constants'

const ChipBar = ({ items, activeValue, onChange, allLabel, className = 'mb-6' }) => (
  <div className={`flex flex-wrap gap-3 ${className}`}>
    {allLabel && (
      <button
        onClick={() => onChange(null)}
        className={`${TAB_BASE} ${activeValue === null || activeValue === undefined ? TAB_ACTIVE : ''}`}
      >
        {allLabel}
      </button>
    )}
    {items.map(item => (
      <button
        key={item.value}
        onClick={() => onChange(item.value)}
        className={`${TAB_BASE} ${activeValue === item.value ? TAB_ACTIVE : ''}`}
      >
        {item.label}
      </button>
    ))}
  </div>
)

export default ChipBar