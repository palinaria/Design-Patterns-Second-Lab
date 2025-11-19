export class RectangleService {
    // Площадь прямоугольника: S = width * height
    calculateArea(rectangle) {
        const points = rectangle.getPoints();
        // Длины всех четырёх сторон (через расстояние между точками)
        const side1 = points[0].distanceTo(points[1]);
        const side2 = points[1].distanceTo(points[2]);
        const side3 = points[2].distanceTo(points[3]);
        const side4 = points[3].distanceTo(points[0]);
        // У прямоугольника есть две короткие и две длинные стороны
        const width = Math.min(side1, side2, side3, side4);
        const height = Math.max(side1, side2, side3, side4);
        return width * height;
    }
    // Периметр прямоугольника: P = сумма всех сторон
    calculatePerimeter(rectangle) {
        const points = rectangle.getPoints();
        let perimeter = 0;
        // Обход всех 4 сторон
        for (let i = 0; i < points.length; i += 1) {
            const nextIndex = (i + 1) % points.length; // чтобы 3→0
            perimeter += points[i].distanceTo(points[nextIndex]);
        }
        return perimeter;
    }
    /**
     * Прямоугольник → квадрат?
     * У квадрата:
     *  - все стороны равны
     *  - диагонали равны (доп. проверка)
     */
    isSquare(rectangle) {
        const points = rectangle.getPoints();
        const EPSILON = 1e-10;
        // Все 4 стороны
        const side1 = points[0].distanceTo(points[1]);
        const side2 = points[1].distanceTo(points[2]);
        const side3 = points[2].distanceTo(points[3]);
        const side4 = points[3].distanceTo(points[0]);
        // Равенство сторон
        const allSidesEqual = Math.abs(side1 - side2) < EPSILON &&
            Math.abs(side2 - side3) < EPSILON &&
            Math.abs(side3 - side4) < EPSILON;
        // Диагонали (через расстояние)
        const diagonal1 = points[0].distanceTo(points[2]);
        const diagonal2 = points[1].distanceTo(points[3]);
        const diagonalsEqual = Math.abs(diagonal1 - diagonal2) < EPSILON;
        return allSidesEqual && diagonalsEqual;
    }
    /**
     * Ромб:
     *  - все стороны равны
     *  (диагонали не обязаны быть равными!)
     */
    isRhombus(rectangle) {
        const points = rectangle.getPoints();
        const EPSILON = 1e-10;
        const side1 = points[0].distanceTo(points[1]);
        const side2 = points[1].distanceTo(points[2]);
        const side3 = points[2].distanceTo(points[3]);
        const side4 = points[3].distanceTo(points[0]);
        return (Math.abs(side1 - side2) < EPSILON &&
            Math.abs(side2 - side3) < EPSILON &&
            Math.abs(side3 - side4) < EPSILON);
    }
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
    isTrapezoid(rectangle) {
        const points = rectangle.getPoints();
        const EPSILON = 1e-10;
        const isParallel = (p1, p2, p3, p4) => {
            // Вектор v1 = p1→p2
            const v1x = p2.x - p1.x;
            const v1y = p2.y - p1.y;
            // Вектор v2 = p3→p4
            const v2x = p4.x - p3.x;
            const v2y = p4.y - p3.y;
            // Векторное произведение (2D)
            const cross = Math.abs(v1x * v2y - v1y * v2x);
            // cross ≈ 0 → параллельно
            return cross < EPSILON;
        };
        // Проверяем пары противоположных сторон
        const pair1Parallel = isParallel(points[0], points[1], points[2], points[3]); // AB ∥ CD
        const pair2Parallel = isParallel(points[1], points[2], points[3], points[0]); // BC ∥ DA
        return pair1Parallel || pair2Parallel;
    }
}
//# sourceMappingURL=RectangleService.js.map