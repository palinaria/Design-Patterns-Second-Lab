import { Shape } from './Shape.js';
import { IShapeWithPoints } from './IShapeWithPoints.js';
import { Point } from './Point.js';


export class Rectangle extends Shape implements IShapeWithPoints {
  constructor(
    id: string,
    name: string,
    public readonly p1: Point,
    public readonly p2: Point,
    public readonly p3: Point,
    public readonly p4: Point,
  ) {
    super(id, name);// родительский shape
  }

  /**
   * @method getPoints
   * @description Реализация IShapeWithPoints. Возвращает массив точек прямоугольника.
   * @returns {Point[]} Массив точек.
   */
  public getPoints(): Point[] {
    return [this.p1, this.p2, this.p3, this.p4];
  }
}
