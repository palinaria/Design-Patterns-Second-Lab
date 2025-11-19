import { Shape } from './Shape.js';
import { Point } from './Point.js';

export class Pyramid extends Shape {
  constructor(
    id: string,
    name: string,
    public readonly apex: Point,
    public readonly base1: Point,
    public readonly base2: Point,
    public readonly base3: Point,
    public readonly base4: Point,
  ) {
    super(id, name);
  }

  public getBasePoints(): Point[] {
    return [this.base1, this.base2, this.base3, this.base4];// getter
  }

  public getApex(): Point {
    return this.apex;
  }
}
