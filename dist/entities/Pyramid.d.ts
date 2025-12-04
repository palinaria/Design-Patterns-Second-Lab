import { Shape } from './Shape.js';
import { IShapeWithPoints } from './IShapeWithPoints.js';
import { Point } from './Point.js';
export declare class Pyramid extends Shape implements IShapeWithPoints {
    readonly apex: Point;
    readonly base1: Point;
    readonly base2: Point;
    readonly base3: Point;
    readonly base4: Point;
    constructor(id: string, name: string, apex: Point, base1: Point, base2: Point, base3: Point, base4: Point);
    getBasePoints(): Point[];
    getApex(): Point;
    /**
     * @method getPoints
     * @description Реализация IShapeWithPoints. Возвращает массив всех точек пирамиды (основание + вершина).
     * @returns {Point[]} Массив точек.
     */
    getPoints(): Point[];
}
//# sourceMappingURL=Pyramid.d.ts.map