export function TodoSearch({ value, onChange, onClear, isSearching }) {
  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input
          type="search"
          className="todo-search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Поиск по задачам..."
          aria-label="Поиск по задачам"
        />
        {isSearching && (
          <span className="search-status" aria-live="polite">
            Поиск...
          </span>
        )}
      </div>

      {value !== '' && (
        <button type="button" className="clear-search-btn" onClick={onClear}>
          Очистить
        </button>
      )}
    </div>
  );
}