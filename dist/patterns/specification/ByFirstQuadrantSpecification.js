import { BaseSpecification } from './BaseSpecification.js';
/**
 * @class ByFirstQuadrantSpecification
 * @description Спецификация для поиска фигур, все точки которых находятся в первом квадранте (x >= 0, y >= 0).
 * Применяется только к фигурам, реализующим IShapeWithPoints.
 */
export class ByFirstQuadrantSpecification extends BaseSpecification {
    /**
     * Проверяет, находятся ли все точки фигуры в первом квадранте
     */
    isSatisfiedBy(item) {
        // Если фигура не имеет метода getPoints — она не подходит
        if (!('getPoints' in item))
            return false;
        // Получаем точки фигуры (приводим объект к интерфейсу с точками)
        const points = item.getPoints();
        // Проверяем: каждая точка должна быть в первом квадранте (x >= 0 и y >= 0)
        return points.every(point => point.x >= 0 && point.y >= 0);
    }
}
//# sourceMappingURL=ByFirstQuadrantSpecification.js.map