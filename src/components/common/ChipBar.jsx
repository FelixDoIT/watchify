import { Button } from 'react-bootstrap'

const ChipBar = ({ items, activeValue, onChange, allLabel, className = 'mb-4' }) => {
  const isActive = (val) =>
    val === null
      ? activeValue === null || activeValue === undefined
      : activeValue === val

  return (
    <div className={`d-flex flex-wrap gap-2 ${className}`}>
      {allLabel && (
        <Button
          size="sm"
          variant={isActive(null) ? 'info' : 'outline-secondary'}
          className={`rounded-pill ${isActive(null) ? 'text-dark fw-semibold' : ''}`}
          onClick={() => onChange(null)}
        >
          {allLabel}
        </Button>
      )}
      {items.map(item => (
        <Button
          key={item.value}
          size="sm"
          variant={isActive(item.value) ? 'info' : 'outline-secondary'}
          className={`rounded-pill ${isActive(item.value) ? 'text-dark fw-semibold' : ''}`}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  )
}

export default ChipBar
