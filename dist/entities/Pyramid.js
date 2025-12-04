import { Shape } from './Shape.js';
export class Pyramid extends Shape {
    apex;
    base1;
    base2;
    base3;
    base4;
    constructor(id, name, apex, base1, base2, base3, base4) {
        super(id, name);
        this.apex = apex;
        this.base1 = base1;
        this.base2 = base2;
        this.base3 = base3;
        this.base4 = base4;
    }
    getBasePoints() {
        return [this.base1, this.base2, this.base3, this.base4]; // getter
    }
    getApex() {
        return this.apex;
    }
    /**
     * @method getPoints
     * @description Реализация IShapeWithPoints. Возвращает массив всех точек пирамиды (основание + вершина).
     * @returns {Point[]} Массив точек.
     */
    getPoints() {
        return [...this.getBasePoints(), this.getApex()];
    }
}
//# sourceMappingURL=Pyramid.js.map