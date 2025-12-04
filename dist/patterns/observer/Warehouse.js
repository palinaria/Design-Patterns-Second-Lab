import { ShapeCalculator } from '../../services/ShapeCalculator.js';
import { logger } from '../../utils/logger.js';
export class Warehouse {
    // Единственный экземпляр класса (для Singleton).
    static instance = null; // static поле принадлежит самому классу, а не экземпляру. Это нужно для реализации Singleton.
    // единственную переменную, которая будет хранить единственный экземпляр Warehouse.
    metrics = new Map(); // ключ - ID фигуры, значение - метрики.Создаем пустую карту
    calculator = new ShapeCalculator(); //экземпляр сервиса ShapeCalculator.
    //Singletone
    constructor() {
        logger.info('Warehouse: Инициализация единственного экземпляра (Singleton).');
    }
    static getInstance() {
        if (!Warehouse.instance) {
            Warehouse.instance = new Warehouse();
        }
        return Warehouse.instance;
    }
    // Метод Observer. Вызывается, когда наблюдаемая фигура меняется.
    update(subject) {
        logger.info(`Warehouse: Получено уведомление об изменении фигуры ID: ${subject.id}. Пересчет метрик.`);
        const area = this.calculator.calculateArea(subject);
        const perimeter = this.calculator.calculatePerimeter(subject);
        const volume = this.calculator.calculateVolume(subject);
        const newMetrics = {
            shapeId: subject.id,
            shapeName: subject.name,
            area: area,
            perimeter: perimeter,
            volume: volume,
            lastUpdated: new Date(),
        };
        this.metrics.set(subject.id, newMetrics); // set добавляет или обновляет запись.ключ — ID фигуры, а значение — объект с метриками.
        logger.info(`Warehouse: Метрики для ${subject.name} (ID: ${subject.id}) обновлены. Площадь: ${area.toFixed(2)}.`);
    }
    // Получает метрики фигуры по ее ID.
    getMetrics(id) {
        return this.metrics.get(id);
    }
    // Получает все хранящиеся метрики ввиде массива
    getAllMetrics() {
        return Array.from(this.metrics.values());
    }
    // полностью очищает хранилище метрик
    clear() {
        this.metrics.clear();
    }
}
//# sourceMappingURL=Warehouse.js.map