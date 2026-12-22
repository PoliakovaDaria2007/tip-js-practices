import { spawn } from 'node:child_process';

// Запускаем API
const api = spawn('node', ['api/server.mjs'], { stdio: 'inherit', shell: true });
// Запускаем статический сервер
const staticServer = spawn('node', ['tools/static-server.mjs'], { stdio: 'inherit', shell: true });

// Обработка закрытия
process.on('SIGINT', () => {
    api.kill();
    staticServer.kill();
    process.exit();
});