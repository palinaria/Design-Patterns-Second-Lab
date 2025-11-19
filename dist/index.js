// Импортируем необходимые модули и классы
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { FileReader } from './utils/fileReader.js';
import { RectangleFactory } from './factories/RectangleFactory.js';
import { PyramidFactory } from './factories/PyramidFactory.js';
import { RectangleService } from './services/RectangleService.js';
import { PyramidService } from './services/PyramidService.js';
import { RectangleValidator } from './validators/RectangleValidator.js';
import { logger } from './utils/logger.js';
// Получаем путь к текущему файлу и корню проекта
const currentFilePath = fileURLToPath(import.meta.url); // Полный путь к этому файлу
const currentDir = dirname(currentFilePath); // Директория текущего файла
const projectRoot = join(currentDir, '..'); // Корневая директория проекта
// Функция обработки всех прямоугольников из файла
function processRectangles() {
    logger.info('=== Processing Rectangles ==='); // Логируем начало обработки
    const fileReader = new FileReader(); // Создаём объект для чтения файлов
    const rectangleFactory = new RectangleFactory(); // Фабрика для создания объектов Rectangle
    const rectangleService = new RectangleService(); // Сервис для расчётов по прямоугольникам
    const rectangleValidator = new RectangleValidator(); // Валидатор прямоугольников
    const rectangleFilePath = join(projectRoot, 'data', 'rectangles.txt'); // Путь к файлу с прямоугольниками
    try {
        const lines = fileReader.readLines(rectangleFilePath); // Читаем все строки из файла
        lines.forEach((line, index) => {
            try {
                const data = fileReader.parseLineToArray(line); // Преобразуем строку в массив координат
                const rectangle = rectangleFactory.createFromData(data); // Создаём объект Rectangle
                logger.info(`Rectangle ${rectangle.id} created successfully`); // Лог успеха создания
                // Вычисления по прямоугольнику
                const area = rectangleService.calculateArea(rectangle); // Площадь
                const perimeter = rectangleService.calculatePerimeter(rectangle); // Периметр
                const isSquare = rectangleService.isSquare(rectangle); // Проверка на квадрат
                const isRhombus = rectangleService.isRhombus(rectangle); // Проверка на ромб
                const isTrapezoid = rectangleService.isTrapezoid(rectangle); // Проверка на трапецию
                const isConvex = rectangleValidator.isConvex(rectangle.getPoints()); // Проверка на выпуклость
                // Логирование результатов
                logger.info(`  Area: ${area.toFixed(2)}`);
                logger.info(`  Perimeter: ${perimeter.toFixed(2)}`);
                logger.info(`  Is Square: ${isSquare}`);
                logger.info(`  Is Rhombus: ${isRhombus}`);
                logger.info(`  Is Trapezoid: ${isTrapezoid}`);
                logger.info(`  Is Convex: ${isConvex}`);
            }
            catch (error) {
                logger.warn(`Line ${index + 1} skipped: ${error.message}`); // Лог ошибки для конкретной строки
            }
        });
    }
    catch (error) {
        logger.error(`Failed to process rectangles: ${error.message}`); // Лог ошибки при чтении файла
    }
}
// Функция обработки всех пирамид из файла
function processPyramids() {
    logger.info('=== Processing Pyramids ===');
    const fileReader = new FileReader(); // Чтение файлов
    const pyramidFactory = new PyramidFactory(); // Создание объектов Pyramid
    const pyramidService = new PyramidService(); // Вычисления для пирамид
    const pyramidFilePath = join(projectRoot, 'data', 'pyramids.txt'); // Путь к файлу
    try {
        const lines = fileReader.readLines(pyramidFilePath);
        lines.forEach((line, index) => {
            try {
                const data = fileReader.parseLineToArray(line);
                const pyramid = pyramidFactory.createFromData(data); // Создание объекта Pyramid
                logger.info(`Pyramid ${pyramid.id} created successfully`);
                // Вычисления
                const volume = pyramidService.calculateVolume(pyramid); // Объём
                const surfaceArea = pyramidService.calculateSurfaceArea(pyramid); // Площадь поверхности
                const isBaseOnPlane = pyramidService.isBaseOnCoordinatePlane(pyramid); // Проверка, лежит ли основание на плоскости
                const volumeRatio = pyramidService.calculateVolumeRatio(pyramid, 0); // Соотношение объёмов при z=0
                // Логирование результатов
                logger.info(`  Volume: ${volume.toFixed(2)}`);
                logger.info(`  Surface Area: ${surfaceArea.toFixed(2)}`);
                logger.info(`  Base on coordinate plane: ${isBaseOnPlane}`);
                logger.info(`  Volume ratio (plane z=0): upper=${volumeRatio.upper.toFixed(2)}, lower=${volumeRatio.lower.toFixed(2)}`);
            }
            catch (error) {
                logger.warn(`Line ${index + 1} skipped: ${error.message}`);
            }
        });
    }
    catch (error) {
        logger.error(`Failed to process pyramids: ${error.message}`);
    }
}
// Главная функция приложения
function main() {
    logger.info('Application started'); // Лог запуска приложения
    try {
        processRectangles(); // Обработка прямоугольников
        processPyramids(); // Обработка пирамид
    }
    catch (error) {
        logger.error(`Application error: ${error.message}`);
    }
    logger.info('Application finished'); // Лог завершения приложения
}
// Запуск приложения
main();
//# sourceMappingURL=index.js.map