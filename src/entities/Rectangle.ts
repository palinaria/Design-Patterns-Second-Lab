import { Shape } from './Shape.js';
import { Point } from './Point.js';

export class Rectangle extends Shape {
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

  public getPoints(): Point[] {
    return [this.p1, this.p2, this.p3, this.p4];
  }
}
