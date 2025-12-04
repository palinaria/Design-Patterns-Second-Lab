import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';
import { IShapeWithPoints } from '../../entities/IShapeWithPoints.js';

// Компаратор для сортировки фигур по Y-координате первой точки.


export class FirstPointYComparator implements IComparator<Shape> {

  public compare(a: Shape, b: Shape): number {
    if (!('getPoints' in a) || !('getPoints' in b)) {
      // Фигуры без точек всегда считаем равными для сортировки
      return 0;
    }

    const pointsA = (a as IShapeWithPoints).getPoints();
    const pointsB = (b as IShapeWithPoints).getPoints();

    if (pointsA.length === 0 || pointsB.length === 0) {
      return 0;
    }

    return pointsA[0].y - pointsB[0].y;
  }
}
