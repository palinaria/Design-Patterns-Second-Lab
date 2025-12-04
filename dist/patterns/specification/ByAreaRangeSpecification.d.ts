import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
/** Спецификация для поиска фигур по диапазону площади. */
export declare class ByAreaRangeSpecification extends BaseSpecification<Shape> {
    private readonly minArea;
    private readonly maxArea;
    private readonly warehouse;
    /** Задает минимальную и максимальную площадь. */
    constructor(minArea: number, maxArea: number);
    /** Проверяет, попадает ли площадь фигуры в диапазон. */
    isSatisfiedBy(item: Shape): boolean;
}
//# sourceMappingURL=ByAreaRangeSpecification.d.ts.map