import { BaseSpecification } from './BaseSpecification.js';
import { Warehouse } from '../observer/Warehouse.js';
/** Спецификация для поиска фигур по диапазону площади. */
export class ByAreaRangeSpecification extends BaseSpecification {
    minArea;
    maxArea;
    warehouse = Warehouse.getInstance();
    /** Задает минимальную и максимальную площадь. */
    constructor(minArea, maxArea) {
        super();
        this.minArea = minArea;
        this.maxArea = maxArea;
    }
    /** Проверяет, попадает ли площадь фигуры в диапазон. */
    isSatisfiedBy(item) {
        const metrics = this.warehouse.getMetrics(item.id);
        if (!metrics)
            return false;
        const area = metrics.area;
        return area >= this.minArea && area <= this.maxArea;
    }
}
//# sourceMappingURL=ByAreaRangeSpecification.js.map