import { Warehouse } from '../observer/Warehouse.js';
/**
 * @class AreaComparator
 * @description Компаратор для сортировки фигур по их площади.
 * Использует данные из Warehouse.
 */
export class AreaComparator {
    warehouse = Warehouse.getInstance();
    /**
     * @method compare
     * @description Сравнивает две фигуры по их площади.
     * @param {Shape} a - Первая фигура.
     * @param {Shape} b - Вторая фигура.
     * @returns {number} Разница площадей.
     */
    compare(a, b) {
        const metricsA = this.warehouse.getMetrics(a.id);
        const metricsB = this.warehouse.getMetrics(b.id);
        const areaA = metricsA ? metricsA.area : 0; // Проверяем, есть ли метрики (metricsA и metricsB).Если есть, берём площадь (area).
        const areaB = metricsB ? metricsB.area : 0;
        return areaA - areaB;
    }
}
//# sourceMappingURL=AreaComparator.js.map