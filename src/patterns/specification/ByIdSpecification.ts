import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';

/**
 * @class ByIdSpecification
 * @description Спецификация для поиска фигуры по её уникальному ID.
 */
export class ByIdSpecification extends BaseSpecification<Shape> {

  /** Храним ID, который нужно найти */
  private readonly id: string;

  constructor(id: string) {
    super();
    this.id = id;
  }

  /**
   * Проверяет, совпадает ли ID фигуры с нужным ID
   */
  public isSatisfiedBy(item: Shape): boolean {
    return item.id === this.id; // возвращает true, если ID совпал
  }
}
