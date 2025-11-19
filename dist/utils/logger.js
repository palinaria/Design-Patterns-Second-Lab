import pino from 'pino';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
const currentFilePath = fileURLToPath(import.meta.url); // Преобразуем URL текущего файла в абсолютный путь на диске
const currentDir = dirname(currentFilePath); // Получаем директорию, где находится этот файл
const projectRoot = join(currentDir, '..', '..'); // Поднимаемся на два уровня выше, чтобы получить корень проекта
const logFilePath = join(projectRoot, 'logs', 'app.log'); // Формируем путь к файлу логов в папке logs
export const logger = pino({
    level: 'info',
    transport: {
        targets: [
            {
                target: 'pino-pretty', // Первый target: вывод в консоль
                options: {
                    colorize: true,
                    translateTime: 'SYS:standard',
                    ignore: 'pid,hostname',
                },
                level: 'info',
            },
            {
                target: 'pino/file', // Второй target: запись логов в файл
                options: {
                    destination: logFilePath,
                    mkdir: true,
                },
                level: 'info',
            },
        ],
    },
});
//# sourceMappingURL=logger.js.map