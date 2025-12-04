import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
/**
 * @class ByFirstQuadrantSpecification
 * @description Спецификация для поиска фигур, все точки которых находятся в первом квадранте (x >= 0, y >= 0).
 * Применяется только к фигурам, реализующим IShapeWithPoints.
 */
export declare class ByFirstQuadrantSpecification extends BaseSpecification<Shape> {
    /**
     * Проверяет, находятся ли все точки фигуры в первом квадранте
     */
    isSatisfiedBy(item: Shape): boolean;
}
//# sourceMappingURL=ByFirstQuadrantSpecification.d.ts.map