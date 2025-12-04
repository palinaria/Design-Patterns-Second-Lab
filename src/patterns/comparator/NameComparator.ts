import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';


// Компаратор для сортировки фигур по их имени.

export class NameComparator implements IComparator<Shape> {
  public compare(a: Shape, b: Shape): number {
    if (a.name < b.name) {
      return -1;
    }
    if (a.name > b.name) {
      return 1;
    }
    return 0;
  }
}
