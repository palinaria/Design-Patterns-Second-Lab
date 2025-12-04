import { Shape } from './Shape.js';
export class Rectangle extends Shape {
    p1;
    p2;
    p3;
    p4;
    constructor(id, name, p1, p2, p3, p4) {
        super(id, name); // родительский shape
        this.p1 = p1;
        this.p2 = p2;
        this.p3 = p3;
        this.p4 = p4;
    }
    /**
     * @method getPoints
     * @description Реализация IShapeWithPoints. Возвращает массив точек прямоугольника.
     * @returns {Point[]} Массив точек.
     */
    getPoints() {
        return [this.p1, this.p2, this.p3, this.p4];
    }
}
//# sourceMappingURL=Rectangle.js.map