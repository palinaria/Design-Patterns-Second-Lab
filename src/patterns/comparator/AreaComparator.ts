import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';
import { Warehouse } from '../observer/Warehouse.js';

/**
 * @class AreaComparator
 * @description Компаратор для сортировки фигур по их площади.
 * Использует данные из Warehouse.
 */
export class AreaComparator implements IComparator<Shape> {
  private readonly warehouse: Warehouse = Warehouse.getInstance();

  /**
   * @method compare
   * @description Сравнивает две фигуры по их площади.
   * @param {Shape} a - Первая фигура.
   * @param {Shape} b - Вторая фигура.
   * @returns {number} Разница площадей.
   */
  public compare(a: Shape, b: Shape): number {
    const metricsA = this.warehouse.getMetrics(a.id);
    const metricsB = this.warehouse.getMetrics(b.id);

    const areaA = metricsA ? metricsA.area : 0;// Проверяем, есть ли метрики (metricsA и metricsB).Если есть, берём площадь (area).
    const areaB = metricsB ? metricsB.area : 0;

    return areaA - areaB;
  }
}
