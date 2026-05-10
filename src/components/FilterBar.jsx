export default function FilterBar({ filter, onFilter, activeCount, completedCount, onClearCompleted }) {
  return (
    <div className="filter-bar">
      <span className="count">{activeCount} 件残り</span>
      <div className="filters">
        {[
          { key: 'all', label: 'すべて' },
          { key: 'active', label: '未完了' },
          { key: 'completed', label: '完了' },
        ].map(({ key, label }) => (
          <button
            key={key}
            className={`filter-btn ${filter === key ? 'active' : ''}`}
            onClick={() => onFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          完了を削除
        </button>
      )}
    </div>
  )
}
