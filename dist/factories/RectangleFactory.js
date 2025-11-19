import { Rectangle } from '../entities/Rectangle.js';
import { Point } from '../entities/Point.js';
import { RectangleValidator } from '../validators/RectangleValidator.js';
import { ShapeCreationException } from '../exceptions/CustomExceptions.js';
export class RectangleFactory {
    // Валидатор для проверки корректности данных и геометрии прямоугольника
    validator;
    // Счётчик для генерации уникальных ID прямоугольников
    idCounter = 1;
    constructor() {
        this.validator = new RectangleValidator();
    }
    // Основной метод фабрики: создаёт объект Rectangle из массива строковых данных
    createFromData(data) {
        try {
            // 1. Проверка данных на корректность (количество, формат)
            this.validator.validateInputData(data);
            // 2. Преобразование строк в числа
            const coords = data.map((value) => parseFloat(value.trim()));
            // 3. Создание точек прямоугольника
            const p1 = new Point(coords[0], coords[1], coords[2]);
            const p2 = new Point(coords[3], coords[4], coords[5]);
            const p3 = new Point(coords[6], coords[7], coords[8]);
            const p4 = new Point(coords[9], coords[10], coords[11]);
            const points = [p1, p2, p3, p4];
            // 4. Валидация геометрии прямоугольника
            if (!this.validator.validateRectangle(points)) {
                throw new ShapeCreationException('Points do not form a valid rectangle');
            }
            // 5. Генерация уникального ID
            const id = `rect_${this.idCounter}`;
            this.idCounter += 1;
            // 6. Создание и возврат объекта Rectangle
            return new Rectangle(id, 'Rectangle', p1, p2, p3, p4);
        }
        catch (error) {
            // 7. Обработка ошибок: проброс своих исключений
            if (error instanceof ShapeCreationException) {
                throw error;
            }
            throw new ShapeCreationException(`Failed to create rectangle: ${error.message}`);
        }
    }
}
//# sourceMappingURL=RectangleFactory.js.map