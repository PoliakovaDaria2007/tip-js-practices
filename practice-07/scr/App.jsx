import { useState } from 'react';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import { initialTasks, categories } from './data.js';

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [statusFilter, setStatusFilter] = useState('');

  // Вычисляем отфильтрованный массив
  const visibleTasks = tasks.filter((task) => {
    if (statusFilter === '') return true;
    return String(task.completed) === statusFilter;
  });

  // Простая функция переключения статуса
  const handleToggle = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Управление задачами</h1>
      
      <TaskFilters status={statusFilter} onChange={setStatusFilter} />
      
      <TaskList
        tasks={visibleTasks}
        categories={categories}
        onToggle={handleToggle}
        onEdit={() => alert('Редактирование в этом упрощенном варианте отключено')}
        onDelete={() => alert('Удаление отключено')}
      />
    </main>
  );
}