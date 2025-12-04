import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
/** Спецификация для фигур по расстоянию хотя бы одной точки от начала координат */
export declare class ByDistanceFromOriginSpecification extends BaseSpecification<Shape> {
    private readonly minDistance;
    private readonly maxDistance;
    private readonly origin;
    /** Задает минимальное и максимальное расстояние */
    constructor(minDistance: number, maxDistance: number);
    /** Проверяет, есть ли точка фигуры в заданном диапазоне расстояний */
    isSatisfiedBy(item: Shape): boolean;
}
//# sourceMappingURL=ByDistanceFromOriginSpecification.d.ts.map