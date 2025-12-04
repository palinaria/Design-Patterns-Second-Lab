import { Warehouse } from '../observer/Warehouse.js';
//Компаратор для сортировки фигур по их периметру.
export class PerimeterComparator {
    warehouse = Warehouse.getInstance(); // метод возвращает единственный экземпляр Warehouse (Singleton).
    compare(a, b) {
        const metricsA = this.warehouse.getMetrics(a.id);
        const metricsB = this.warehouse.getMetrics(b.id);
        const perimeterA = metricsA ? metricsA.perimeter : 0;
        const perimeterB = metricsB ? metricsB.perimeter : 0;
        return perimeterA - perimeterB;
    }
}
//# sourceMappingURL=PerimeterComparator.js.map