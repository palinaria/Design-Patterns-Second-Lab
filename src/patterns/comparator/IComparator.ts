import { Shape } from '../../entities/Shape.js';

// Компаратор
export interface IComparator<T extends Shape> {
  compare(a: T, b: T): number;
}
