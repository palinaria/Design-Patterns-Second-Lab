import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';


 // Компаратор для сортировки фигур по их уникальному ID.

export class IdComparator implements IComparator<Shape> {

  public compare(a: Shape, b: Shape): number {
    if (a.id < b.id) { // a будет идти перед b при сортировке.
      return -1;
    }
    if (a.id > b.id) {
      return 1;
    }
    return 0;
  }
}
