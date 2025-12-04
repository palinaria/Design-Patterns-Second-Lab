import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
/**
 * @class ByNameSpecification
 * @description Спецификация для поиска фигуры по её имени.
 */
export declare class ByNameSpecification extends BaseSpecification<Shape> {
    /** Храним имя, которое нужно найти */
    private readonly name;
    constructor(name: string);
    /**
     * Проверяет, совпадает ли имя фигуры с нужным именем
     */
    isSatisfiedBy(item: Shape): boolean;
}
//# sourceMappingURL=ByNameSpecification.d.ts.map