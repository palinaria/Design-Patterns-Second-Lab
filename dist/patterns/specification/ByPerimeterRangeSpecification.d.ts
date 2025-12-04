import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
/**
 * @class ByPerimeterRangeSpecification
 * @description Ищет фигуры, периметр которых в заданном диапазоне.
 */
export declare class ByPerimeterRangeSpecification extends BaseSpecification<Shape> {
    /** Минимальный периметр */
    private readonly minPerimeter;
    /** Максимальный периметр */
    private readonly maxPerimeter;
    /** Ссылка на Warehouse для получения метрик */
    private readonly warehouse;
    constructor(minPerimeter: number, maxPerimeter: number);
    /**
     * Проверяет, находится ли периметр фигуры в диапазоне
     */
    isSatisfiedBy(item: Shape): boolean;
}
//# sourceMappingURL=ByPerimeterRangeSpecification.d.ts.map