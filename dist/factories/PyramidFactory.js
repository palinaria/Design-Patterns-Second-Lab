import { Pyramid } from '../entities/Pyramid.js';
import { Point } from '../entities/Point.js';
import { PyramidValidator } from '../validators/PyramidValidator.js';
import { ShapeCreationException } from '../exceptions/CustomExceptions.js';
export class PyramidFactory {
    // Валидатор для проверки корректности данных и геометрии пирамиды
    validator;
    // Счётчик для генерации уникальных ID пирамид
    idCounter = 1;
    constructor() {
        // Инициализация валидатора
        this.validator = new PyramidValidator();
    }
    // Основной метод фабрики: создаёт объект Pyramid из массива строковых данных
    createFromData(data) {
        try {
            // 1. Проверка данных на корректность (количество, формат)
            this.validator.validateInputData(data);
            // 2. Преобразование строк в числа
            const coords = data.map((value) => parseFloat(value.trim()));
            // 3. Создание точек: вершина и четыре точки основания
            const apex = new Point(coords[0], coords[1], coords[2]);
            const base1 = new Point(coords[3], coords[4], coords[5]);
            const base2 = new Point(coords[6], coords[7], coords[8]);
            const base3 = new Point(coords[9], coords[10], coords[11]);
            const base4 = new Point(coords[12], coords[13], coords[14]);
            const basePoints = [base1, base2, base3, base4];
            // 4. Валидация геометрии пирамиды
            if (!this.validator.validatePyramid(apex, basePoints)) {
                throw new ShapeCreationException('Points do not form a valid pyramid');
            }
            // 5. Генерация уникального ID
            const id = `pyramid_${this.idCounter}`;
            this.idCounter += 1;
            // 6. Создание и возврат объекта Pyramid
            return new Pyramid(id, 'Pyramid', apex, base1, base2, base3, base4);
        }
        catch (error) {
            // 7. Обработка ошибок: проброс своих исключений
            if (error instanceof ShapeCreationException) {
                throw error;
            }
            throw new ShapeCreationException(`Failed to create pyramid: ${error.message}`);
        }
    }
}
//# sourceMappingURL=PyramidFactory.js.map