"use strict";

// Здесь мы предполагаем, что функции из task-service.js у вас есть и работают.
// Если их нет, они также могут быть пустыми, но для сохранения (задание 2) нужен только код ниже.
// Импортируем функции сохранения
import { loadTasks, saveTasks, removeSavedTasks } from "./task-storage.js";

const STORAGE_KEY = "tip-js-practice-04:demo";
const initialTasks = [
    { id: 1, title: "Проверить почту", completed: true, priority: "low" },
    { id: 4, title: "Написать отчет", completed: false, priority: "high" },
    { id: 7, title: "Сделать созвон", completed: true, priority: "medium" },
    { id: 10, title: "Изучить JavaScript", completed: false, priority: "medium" }
];
const storage = window.localStorage;

let currentTasks;

// Функция сохранения
function saveCurrentTasks() {
    const result = saveTasks(storage, STORAGE_KEY, currentTasks);
    if (!result.ok) console.error("Ошибка сохранения:", result.error);
}

// Функция загрузки при старте
function initApp() {
    const loaded = loadTasks(storage, STORAGE_KEY, initialTasks);
    currentTasks = loaded.tasks;
    if (loaded.error) console.warn("Загрузка:", loaded.error);
    
    renderApp();
}

// Отрисовка (упрощенная, чтобы проверить задание 2)
function renderApp() {
    const list = document.querySelector("#task-list");
    if (!list) return;
    
    list.innerHTML = "";
    currentTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-card " + (task.completed ? "is-completed" : "");
        li.innerHTML = `
            <span>${task.id} - ${task.title} (${task.priority})</span>
            <button data-action="delete" data-id="${task.id}">Удалить</button>
        `;
        list.appendChild(li);
    });

    // Обновляем сводку (по желанию)
    const summary = document.querySelector("#task-summary");
    if (summary) {
        summary.querySelector('[data-stat="total"]').textContent = currentTasks.length;
        summary.querySelector('[data-stat="visible"]').textContent = currentTasks.length;
        const completed = currentTasks.filter(t => t.completed).length;
        summary.querySelector('[data-stat="completed"]').textContent = completed;
        summary.querySelector('[data-stat="pending"]').textContent = currentTasks.length - completed;
        const progress = currentTasks.length ? (completed / currentTasks.length * 100).toFixed(1) : 0;
        summary.querySelector('[data-stat="progress"]').textContent = `${progress}%`;
    }
}

// Обработка формы (добавление)
const form = document.querySelector("#task-form");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const id = Number(document.querySelector("#task-id").value);
        const title = document.querySelector("#task-title").value;
        const priority = document.querySelector("#task-priority").value;
        
        if (!id || !title) return; // Упрощенная проверка

        if (currentTasks.some(t => t.id === id)) {
            alert("Такой ID уже есть!");
            return;
        }

        currentTasks.push({ id, title, completed: false, priority });
        saveCurrentTasks(); // Сохраняем в localStorage
        renderApp();
        form.reset();
    });
}

// Обработка удаления
document.querySelector("#task-list")?.addEventListener("click", (e) => {
    if (e.target.dataset.action === "delete") {
        const id = Number(e.target.dataset.id);
        currentTasks = currentTasks.filter(t => t.id !== id);
        saveCurrentTasks(); // Сохраняем
        renderApp();
    }
});

// Кнопка сброса
document.querySelector("#reset-btn")?.addEventListener("click", () => {
    removeSavedTasks(storage, STORAGE_KEY);
    currentTasks = JSON.parse(JSON.stringify(initialTasks));
    renderApp();
});

// Запуск
initApp();