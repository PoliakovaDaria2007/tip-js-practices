import http from 'node:http';
import { URL } from 'node:url';

// Импортируем данные из соседнего файла data.js
// (убедитесь, что data.js лежит в той же папке api/)
import { tasks, categories } from './data.js';

const PORT = process.env.PORT || 5505;

const server = http.createServer(async (req, res) => {
    // Настройка CORS для работы с браузером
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

    // Вспомогательная функция для отправки JSON
    const sendJson = (status, data) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    };

    try {
        // 1. GET /api/health
        if (path === '/api/health' && req.method === 'GET') {
            return sendJson(200, { data: { status: 'ok' } });
        }

        // 2. GET /api/tasks (с фильтрами)
        if (path === '/api/tasks' && req.method === 'GET') {
            let filtered = [...tasks];
            
            if (query.has('completed')) {
                const isCompleted = query.get('completed') === 'true';
                filtered = filtered.filter(t => t.completed === isCompleted);
            }
            if (query.has('priority')) {
                filtered = filtered.filter(t => t.priority === query.get('priority'));
            }
            if (query.has('categoryId')) {
                filtered = filtered.filter(t => t.categoryId === Number(query.get('categoryId')));
            }
            if (query.has('q')) {
                const q = query.get('q').toLowerCase();
                filtered = filtered.filter(t => t.title.toLowerCase().includes(q));
            }

            return sendJson(200, { 
                data: filtered, 
                meta: { total: filtered.length } 
            });
        }

        // 3. GET /api/tasks/:id
        const taskMatch = path.match(/^\/api\/tasks\/(\d+)$/);
        if (taskMatch && req.method === 'GET') {
            const id = Number(taskMatch[1]);
            const task = tasks.find(t => t.id === id);
            if (!task) return sendJson(404, { error: { code: 'NOT_FOUND', message: 'Задача не найдена' } });
            return sendJson(200, { data: task });
        }

        // 4. GET /api/categories
        if (path === '/api/categories' && req.method === 'GET') {
            return sendJson(200, { 
                data: categories, 
                meta: { total: categories.length } 
            });
        }

        // 5. POST /api/debug/reset
        if (path === '/api/debug/reset' && req.method === 'POST') {
            // В учебном сервере просто возвращаем успех
            return sendJson(200, { data: { reset: true, total: tasks.length } });
        }

        // Если ничего не подошло — 404
        sendJson(404, { error: { code: 'NOT_FOUND', message: 'Маршрут не найден' } });

    } catch (err) {
        sendJson(500, { error: { code: 'SERVER_ERROR', message: err.message } });
    }
});

server.listen(PORT, () => {
    console.log(`Сервер запущен: http://127.0.0.1:${PORT}/api`);
    console.log(`Для остановки нажмите Ctrl+C`);
});