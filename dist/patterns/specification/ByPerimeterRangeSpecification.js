import { BaseSpecification } from './BaseSpecification.js';
import { Warehouse } from '../observer/Warehouse.js';
/**
 * @class ByPerimeterRangeSpecification
 * @description Ищет фигуры, периметр которых в заданном диапазоне.
 */
export class ByPerimeterRangeSpecification extends BaseSpecification {
    /** Минимальный периметр */
    minPerimeter;
    /** Максимальный периметр */
    maxPerimeter;
    /** Ссылка на Warehouse для получения метрик */
    warehouse = Warehouse.getInstance();
    constructor(minPerimeter, maxPerimeter) {
        super();
        this.minPerimeter = minPerimeter;
        this.maxPerimeter = maxPerimeter;
    }
    /**
     * Проверяет, находится ли периметр фигуры в диапазоне
     */
    isSatisfiedBy(item) {
        const metrics = this.warehouse.getMetrics(item.id); // получаем метрики фигуры
        if (!metrics)
            return false; // если нет данных — фигура не подходит
        const perimeter = metrics.perimeter;
        return perimeter >= this.minPerimeter && perimeter <= this.maxPerimeter; // проверка диапазона
    }
}
//# sourceMappingURL=ByPerimeterRangeSpecification.js.map