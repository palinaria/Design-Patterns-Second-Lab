import { readFileSync } from 'fs';
import { FileReadException } from '../exceptions/CustomExceptions.js';
import { logger } from './logger.js';
export class FileReader {
    // Читает файл построчно → возвращает массив строк
    readLines(filePath) {
        try {
            // Читаем весь файл как текст
            const content = readFileSync(filePath, 'utf-8');
            // Разбиваем по строкам и убираем пустые
            const lines = content.split('\n').filter((line) => line.trim().length > 0);
            // Успешное чтение — пишем в лог
            logger.info(`Successfully read ${lines.length} lines from ${filePath}`);
            return lines;
        }
        catch (error) {
            // Если чтение не удалось — лог и выбрасываем кастомную ошибку
            const errorMessage = `Failed to read file ${filePath}: ${error.message}`;
            logger.error(errorMessage);
            throw new FileReadException(errorMessage);
        }
    }
    // Преобразует строку → массив значений, разбитых по пробелам
    parseLineToArray(line) {
        return line.trim().split(/\s+/); // деление по одному или нескольким пробелам
    }
}
//# sourceMappingURL=fileReader.js.map