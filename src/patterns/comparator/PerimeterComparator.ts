import { IComparator } from './IComparator.js';
import { Shape } from '../../entities/Shape.js';
import { Warehouse } from '../observer/Warehouse.js';

//Компаратор для сортировки фигур по их периметру.

export class PerimeterComparator implements IComparator<Shape> {
  private readonly warehouse: Warehouse = Warehouse.getInstance();// метод возвращает единственный экземпляр Warehouse (Singleton).

  public compare(a: Shape, b: Shape): number {
    const metricsA = this.warehouse.getMetrics(a.id);
    const metricsB = this.warehouse.getMetrics(b.id);

    const perimeterA = metricsA ? metricsA.perimeter : 0;
    const perimeterB = metricsB ? metricsB.perimeter : 0;

    return perimeterA - perimeterB;
  }
}
