import { Shape } from '../../entities/Shape.js';
import { IComparator } from './IComparator.js';

// Вспомогательный класс для сортировки массива фигур.

export class ShapeSorter {
  public static sort(shapes: Shape[], comparator: IComparator<Shape>): Shape[] {
    // Создаем копию массива, чтобы не изменять исходный
    return [...shapes].sort((a, b) => comparator.compare(a, b));
  }
}
