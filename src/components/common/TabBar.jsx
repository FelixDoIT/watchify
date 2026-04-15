import { TAB_BASE, TAB_ACTIVE } from '../../constants'

const TabBar = ({ tabs, activeValue, onChange, className = 'mb-6' }) => (
  <div className={`flex flex-wrap gap-3 ${className}`}>
    {tabs.map(tab => (
      <button
        key={tab.value}
        onClick={() => onChange(tab.value)}
        className={`${TAB_BASE} ${activeValue === tab.value ? TAB_ACTIVE : ''}`}
      >
        {tab.label}
      </button>
    ))}
  </div>
)

export default TabBar
