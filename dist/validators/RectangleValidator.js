import { ValidationException } from '../exceptions/CustomExceptions.js';
const NUMBER_REGEX = /^-?\d+(\.\d+)?$/;
export class RectangleValidator {
    // Проверка корректности входных данных (12 координат для прямоугольника)
    validateInputData(data) {
        if (data.length !== 12) {
            throw new ValidationException(`Expected 12 coordinates for rectangle, got ${data.length}`);
        }
        for (const value of data) {
            if (!NUMBER_REGEX.test(value.trim())) {
                throw new ValidationException(`Invalid number format: ${value}`);
            }
        }
    }
    // Проверка, что 4 точки формируют прямоугольник
    validateRectangle(points) {
        if (points.length !== 4)
            return false;
        // Проверяем, что не три точки лежат на одной линии
        if (this.areThreePointsCollinear(points[0], points[1], points[2]) ||
            this.areThreePointsCollinear(points[0], points[1], points[3]) ||
            this.areThreePointsCollinear(points[0], points[2], points[3]) ||
            this.areThreePointsCollinear(points[1], points[2], points[3])) {
            return false;
        }
        return true;
    }
    // Вычисляем псевдоплощадь треугольника, образованного тремя точками:
    // Если area ≈ 0 → точки на одной линии.
    areThreePointsCollinear(p1, p2, p3) {
        const EPSILON = 1e-10;
        const area = Math.abs((p2.x - p1.x) * (p3.y - p1.y) - (p3.x - p1.x) * (p2.y - p1.y));
        return area < EPSILON;
    }
    // Проверка, является ли четырёхугольник выпуклым
    isConvex(points) {
        if (points.length !== 4)
            return false;
        const crossProducts = [];
        for (let i = 0; i < 4; i += 1) {
            const p1 = points[i];
            const p2 = points[(i + 1) % 4];
            const p3 = points[(i + 2) % 4];
            const v1x = p2.x - p1.x;
            const v1y = p2.y - p1.y;
            const v2x = p3.x - p2.x;
            const v2y = p3.y - p2.y;
            const cross = v1x * v2y - v1y * v2x;
            crossProducts.push(cross);
        }
        const allPositive = crossProducts.every((cp) => cp > 0);
        const allNegative = crossProducts.every((cp) => cp < 0);
        return allPositive || allNegative;
    }
}
//# sourceMappingURL=RectangleValidator.js.map