import { Shape } from '../../entities/Shape.js';
export interface IComparator<T extends Shape> {
    compare(a: T, b: T): number;
}
//# sourceMappingURL=IComparator.d.ts.map