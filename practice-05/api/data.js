"use strict";

// Категории задач
export const categories = [
    { id: 1, name: "Учеба" },
    { id: 2, name: "Работа" },
    { id: 3, name: "Дом" }
];

// Исходный набор задач
// Обратите внимание: задачи с id 4, 13 и 34 имеют completed: false и priority: "high", 
// чтобы проходил запрос с фильтрами из вашего задания.
export const tasks = [
    { id: 1, title: "Проверить почту", completed: true, priority: "low", categoryId: 2 },
    { id: 2, title: "Купить продукты", completed: false, priority: "medium", categoryId: 3 },
    { id: 4, title: "Написать отчет", completed: false, priority: "high", categoryId: 2 },
    { id: 5, title: "Сделать зарядку", completed: true, priority: "low", categoryId: 3 },
    { id: 7, title: "Сделать созвон", completed: true, priority: "medium", categoryId: 2 },
    { id: 10, title: "Изучить JavaScript", completed: false, priority: "medium", categoryId: 1 },
    { id: 13, title: "Подготовить презентацию", completed: false, priority: "high", categoryId: 1 },
    { id: 15, title: "Выгулять собаку", completed: true, priority: "low", categoryId: 3 },
    { id: 20, title: "Изучить localStorage", completed: false, priority: "high", categoryId: 1 },
    { id: 25, title: "Полить цветы", completed: false, priority: "low", categoryId: 3 },
    { id: 30, title: "Проверить баги", completed: true, priority: "medium", categoryId: 2 },
    { id: 34, title: "Написать документацию", completed: false, priority: "high", categoryId: 2 }
];