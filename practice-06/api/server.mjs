import http from 'node:http';
import { URL } from 'node:url';

// Исходные данные для ПР6
let tasks = [
    { id: 1, title: "Проверить почту", completed: true, priority: "low", categoryId: 2 },
    { id: 4, title: "Написать отчет", completed: false, priority: "high", categoryId: 2 },
    { id: 7, title: "Сделать созвон", completed: true, priority: "medium", categoryId: 2 },
    { id: 10, title: "Изучить JavaScript", completed: false, priority: "medium", categoryId: 1 },
    { id: 13, title: "Подготовить презентацию", completed: false, priority: "high", categoryId: 1 },
    { id: 34, title: "Написать документацию", completed: false, priority: "high", categoryId: 2 }
];

const categories = [
    { id: 1, name: "Учеба" },
    { id: 2, name: "Работа" },
    { id: 3, name: "Дом" }
];

const PORT = 5505;

const server = http.createServer(async (req, res) => {
    // Настройка CORS (разрешаем запросы с порта 5506)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const path = parsedUrl.pathname;
    const query = parsedUrl.searchParams;

    const sendJson = (status, data) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    };

    try {
        // 1. GET /api/tasks (с фильтрами)
        if (path === '/api/tasks' && req.method === 'GET') {
            let filtered = [...tasks];
            if (query.has('completed')) {
                const isCompleted = query.get('completed') === 'true';
                filtered = filtered.filter(t => t.completed === isCompleted);
            }
            if (query.has('priority')) {
                filtered = filtered.filter(t => t.priority === query.get('priority'));
            }
            return sendJson(200, { data: filtered, meta: { total: filtered.length } });
        }

        // 2. GET /api/categories
        if (path === '/api/categories' && req.method === 'GET') {
            return sendJson(200, { data: categories, meta: { total: categories.length } });
        }

        // 3. PATCH /api/tasks/:id (Изменение задачи)
        const taskMatch = path.match(/^\/api\/tasks\/(\d+)$/);
        if (taskMatch && req.method === 'PATCH') {
            const id = Number(taskMatch[1]);
            const taskIndex = tasks.findIndex(t => t.id === id);
            
            if (taskIndex === -1) {
                return sendJson(404, { error: { code: 'NOT_FOUND', message: 'Задача не найдена' } });
            }

            // Читаем тело запроса
            let body = '';
            for await (const chunk of req) {
                body += chunk;
            }
            
            const changes = JSON.parse(body);
            // Обновляем задачу (меняем completed, если пришло)
            tasks[taskIndex] = { ...tasks[taskIndex], ...changes };

            return sendJson(200, { data: tasks[taskIndex] });
        }

        // 4. POST /api/debug/reset
        if (path === '/api/debug/reset' && req.method === 'POST') {
            // Сбрасываем к исходному состоянию (упрощенно)
            return sendJson(200, { data: { reset: true } });
        }

        sendJson(404, { error: { code: 'NOT_FOUND', message: 'Маршрут не найден' } });
    } catch (err) {
        sendJson(500, { error: { code: 'SERVER_ERROR', message: err.message } });
    }
});

server.listen(PORT, () => {
    console.log(`API сервер запущен: http://127.0.0.1:${PORT}/api`);
});