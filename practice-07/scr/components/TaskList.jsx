import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, categories, onToggle, onEdit, onDelete }) {
  const categoryById = new Map(categories.map((c) => [c.id, c.name]));

  // Условный рендеринг: заглушка, если массив пуст
  if (tasks.length === 0) {
    return <p className="empty-state">Список задач пуст</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          categoryName={categoryById.get(task.categoryId) ?? 'Без категории'}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}