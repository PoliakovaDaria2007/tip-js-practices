const PRIORITY_LABEL = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };

export default function TaskItem({ task, categoryName, onToggle, onEdit, onDelete }) {
  return (
    <li className={task.completed ? 'task-item completed' : 'task-item'}>
      <div className="task-main">
        <strong>{task.title}</strong>
        <span className="status">
          {task.completed ? 'Выполнена' : 'В работе'}
        </span>
        <span className="priority">{PRIORITY_LABEL[task.priority]}</span>
        <span className="category">{categoryName}</span>
      </div>
      <div className="task-actions">
        <button type="button" onClick={() => onToggle(task.id)}>
          {task.completed ? 'Вернуть в работу' : 'Завершить'}
        </button>
        <button type="button" onClick={() => onEdit(task.id)}>Изменить</button>
        <button type="button" onClick={() => onDelete(task.id)}>Удалить</button>
      </div>
    </li>
  );
}

















