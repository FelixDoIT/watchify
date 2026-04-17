import { Form } from 'react-bootstrap'

const sortOptions = [
  { value: 'rating', label: 'Rating' },
  { value: 'year', label: 'Release Year' },
]

const SortBar = ({ value, onChange }) => (
  <div className="d-flex align-items-center gap-2 mb-4">
    <span className="small fw-semibold text-body-secondary">Sort by:</span>
    <Form.Select
      size="sm"
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-auto"
    >
      {sortOptions.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </Form.Select>
  </div>
)

export default SortBar

