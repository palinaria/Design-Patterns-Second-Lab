import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
/**
 * @class ByIdSpecification
 * @description Спецификация для поиска фигуры по её уникальному ID.
 */
export declare class ByIdSpecification extends BaseSpecification<Shape> {
    /** Храним ID, который нужно найти */
    private readonly id;
    constructor(id: string);
    /**
     * Проверяет, совпадает ли ID фигуры с нужным ID
     */
    isSatisfiedBy(item: Shape): boolean;
}
//# sourceMappingURL=ByIdSpecification.d.ts.map