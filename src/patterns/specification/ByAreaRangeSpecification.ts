import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
import { Warehouse } from '../observer/Warehouse.js';

/** Спецификация для поиска фигур по диапазону площади. */
export class ByAreaRangeSpecification extends BaseSpecification<Shape> {
  private readonly minArea: number;
  private readonly maxArea: number;
  private readonly warehouse: Warehouse = Warehouse.getInstance();

  /** Задает минимальную и максимальную площадь. */
  constructor(minArea: number, maxArea: number) {
    super();
    this.minArea = minArea;
    this.maxArea = maxArea;
  }

  /** Проверяет, попадает ли площадь фигуры в диапазон. */
  public isSatisfiedBy(item: Shape): boolean {
    const metrics = this.warehouse.getMetrics(item.id);
    if (!metrics) return false;
    const area = metrics.area;
    return area >= this.minArea && area <= this.maxArea;
  }
}
