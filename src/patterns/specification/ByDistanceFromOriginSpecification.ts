import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
import { IShapeWithPoints } from '../../entities/IShapeWithPoints.js';
import { Point } from '../../entities/Point.js';

// ищем фигуры которые находятся ближе или дальше от центра системы координат



/** Спецификация для фигур по расстоянию хотя бы одной точки от начала координат */
export class ByDistanceFromOriginSpecification extends BaseSpecification<Shape> {
  private readonly minDistance: number;
  private readonly maxDistance: number;
  private readonly origin: Point = new Point(0, 0, 0);

  /** Задает минимальное и максимальное расстояние */
  constructor(minDistance: number, maxDistance: number) {
    super();
    this.minDistance = minDistance;
    this.maxDistance = maxDistance;
  }

  /** Проверяет, есть ли точка фигуры в заданном диапазоне расстояний */
  public isSatisfiedBy(item: Shape): boolean {
    if (!('getPoints' in item)) return false; // Если фигура вообще не имеет точек (не реализует getPoints) — сразу не подходит

    const points = (item as IShapeWithPoints).getPoints();// Получаем точки фигуры

    return points.some(point => {
      const distance = point.distanceTo(this.origin);
      return distance >= this.minDistance && distance <= this.maxDistance;
    });
  }
}
