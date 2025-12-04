import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';
import { Warehouse } from '../observer/Warehouse.js';

/**
 * @class ByPerimeterRangeSpecification
 * @description Ищет фигуры, периметр которых в заданном диапазоне.
 */
export class ByPerimeterRangeSpecification extends BaseSpecification<Shape> {

  /** Минимальный периметр */
  private readonly minPerimeter: number;

  /** Максимальный периметр */
  private readonly maxPerimeter: number;

  /** Ссылка на Warehouse для получения метрик */
  private readonly warehouse: Warehouse = Warehouse.getInstance();

  constructor(minPerimeter: number, maxPerimeter: number) {
    super();
    this.minPerimeter = minPerimeter;
    this.maxPerimeter = maxPerimeter;
  }

  /**
   * Проверяет, находится ли периметр фигуры в диапазоне
   */
  public isSatisfiedBy(item: Shape): boolean {
    const metrics = this.warehouse.getMetrics(item.id); // получаем метрики фигуры
    if (!metrics) return false; // если нет данных — фигура не подходит

    const perimeter = metrics.perimeter;
    return perimeter >= this.minPerimeter && perimeter <= this.maxPerimeter; // проверка диапазона
  }
}
