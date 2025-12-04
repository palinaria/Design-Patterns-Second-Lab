import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';
/**
 * @class AreaComparator
 * @description Компаратор для сортировки фигур по их площади.
 * Использует данные из Warehouse.
 */
export declare class AreaComparator implements IComparator<Shape> {
    private readonly warehouse;
    /**
     * @method compare
     * @description Сравнивает две фигуры по их площади.
     * @param {Shape} a - Первая фигура.
     * @param {Shape} b - Вторая фигура.
     * @returns {number} Разница площадей.
     */
    compare(a: Shape, b: Shape): number;
}
//# sourceMappingURL=AreaComparator.d.ts.map