import { Shape } from './Shape.js';
import { Point } from './Point.js';
export declare class Rectangle extends Shape {
    readonly p1: Point;
    readonly p2: Point;
    readonly p3: Point;
    readonly p4: Point;
    constructor(id: string, name: string, p1: Point, p2: Point, p3: Point, p4: Point);
    getPoints(): Point[];
}
//# sourceMappingURL=Rectangle.d.ts.map