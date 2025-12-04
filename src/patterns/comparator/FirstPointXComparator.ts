import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';
import { IShapeWithPoints } from '../../entities/IShapeWithPoints.js';

// Компаратор для сортировки фигур по X-координате первой точки.

export class FirstPointXComparator implements IComparator<Shape> {

  public compare(a: Shape, b: Shape): number {
    if (!('getPoints' in a) || !('getPoints' in b)) {
      // Проверяем, реализуют ли фигуры метод getPoints (т.е. поддерживают интерфейс IShapeWithPoints).
      return 0;
    }

    const pointsA = (a as IShapeWithPoints).getPoints();
    const pointsB = (b as IShapeWithPoints).getPoints();

    if (pointsA.length === 0 || pointsB.length === 0) {
      return 0; // Если у фигур нет точек, возвращаем 0.
    }

    return pointsA[0].x - pointsB[0].x;// Берём X-координату первой точки каждой фигуры и возвращаем разницу.
  }
}
// Сортировка объектов по координатам X первой точки — часть требования сортировки через Comparator.
