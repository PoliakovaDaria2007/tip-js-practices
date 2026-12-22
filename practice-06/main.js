"use strict";

import { createApiClient } from "./api-client.js";
import { createTaskApi } from "./task-api.js";
import { createAppController } from "./app-controller.js";
import { createDomView } from "./dom-app.js";

// 1. Определяем адрес API
const apiUrl = "http://127.0.0.1:5505/api";

// 2. Создаем экземпляры клиента, API и интерфейса
const client = createApiClient(apiUrl);
const api = createTaskApi(client);
const view = createDomView();

// 3. Создаем контроллер
const controller = createAppController({ api, view });

// 4. Настраиваем обработчики событий
function initApp() {
    // Форма добавления/редактирования
    const form = document.querySelector("#task-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const draft = {
                title: document.querySelector("#task-title").value,
                priority: document.querySelector("#task-priority").value,
                categoryId: document.querySelector("#task-category").value
            };
            controller.submit(draft);
        });
    }

    // Клики по карточкам задач (toggle, delete, edit)
    const list = document.querySelector("#task-list");
    if (list) {
        list.addEventListener("click", (e) => {
            const btn = e.target.closest("button[data-action]");
            if (!btn) return;
            
            const card = btn.closest("li[data-task-id]");
            const id = Number(card.dataset.taskId);
            const action = btn.dataset.action;

            if (action === "toggle") controller.toggleTask(id);
            if (action === "delete") controller.deleteTask(id);
            if (action === "edit") controller.beginEdit(id);
        });
    }

    // Фильтры
    const filters = document.querySelector("#filters");
    if (filters) {
        filters.addEventListener("click", (e) => {
            const btn = e.target.closest("button[data-filter]");
            if (!btn) return;
            
            // Обновляем классы активности
            document.querySelectorAll('button[data-filter]').forEach(b => {
                const isActive = b === btn;
                b.classList.toggle("is-active", isActive);
                b.setAttribute("aria-pressed", String(isActive));
            });

            controller.applyFilters({ completed: btn.dataset.filter });
        });
    }

    // Кнопка сброса
    const resetBtn = document.querySelector("#reset-btn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => controller.resetData());
    }

    // Запуск начальной загрузки
    controller.start({});
    
    // Тестовый крючок для браузерных проверок
    window.practice06 = { ready: true };
}

initApp();