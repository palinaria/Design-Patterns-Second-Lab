import { Rectangle } from '../entities/Rectangle.js';
export declare class RectangleService {
    calculateArea(rectangle: Rectangle): number;
    calculatePerimeter(rectangle: Rectangle): number;
    /**
     * Прямоугольник → квадрат?
     * У квадрата:
     *  - все стороны равны
     *  - диагонали равны (доп. проверка)
     */
    isSquare(rectangle: Rectangle): boolean;
    /**
     * Ромб:
     *  - все стороны равны
     *  (диагонали не обязаны быть равными!)
     */
    isRhombus(rectangle: Rectangle): boolean;
    /**
     * Трапеция:
     *  - хотя бы одна пара противоположных сторон параллельна
     *
     * Проверка параллельности через векторное произведение:
     *
     *  Если cross(v1, v2) = 0 → векторы параллельны.
     *
     *  cross = v1x * v2y - v1y * v2x
     */
    isTrapezoid(rectangle: Rectangle): boolean;
}
//# sourceMappingURL=RectangleService.d.ts.map