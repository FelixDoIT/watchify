import { TAB_BASE, TAB_ACTIVE } from '../../constants'

const FilterBar = ({ filters, selected, onSelect }) => (
  <div className="flex flex-wrap gap-2 mb-6">
    <button
      onClick={() => onSelect(null)}
      className={`${TAB_BASE} ${!selected ? TAB_ACTIVE : ''}`}
    >
      All
    </button>
    {filters.map(filter => {
      const filterId = filter.mal_id || filter.id
      return (
        <button
          key={filterId}
          onClick={() => onSelect(filterId)}
          className={`${TAB_BASE} ${selected === filterId ? TAB_ACTIVE : ''}`}
        >
          {filter.name}
        </button>
      )
    })}
  </div>
)

export default FilterBar