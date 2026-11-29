const OPTIONS = [
  { value: '', label: 'Все' },
  { value: 'false', label: 'В работе' },
  { value: 'true', label: 'Завершённые' },
];

export default function TaskFilters({ status, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Фильтр по статусу">
      {OPTIONS.map((opt) => {
        const isActive = status === opt.value;
        return (
          <button
            key={opt.value || 'all'}
            type="button"
            className={isActive ? 'filter-btn active' : 'filter-btn'}
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}