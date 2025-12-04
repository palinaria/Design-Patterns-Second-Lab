import { BaseSpecification } from './BaseSpecification.js';
import { Shape } from '../../entities/Shape.js';

/**
 * @class ByNameSpecification
 * @description Спецификация для поиска фигуры по её имени.
 */
export class ByNameSpecification extends BaseSpecification<Shape> {

  /** Храним имя, которое нужно найти */
  private readonly name: string;

  constructor(name: string) {
    super();
    this.name = name;
  }

  /**
   * Проверяет, совпадает ли имя фигуры с нужным именем
   */
  public isSatisfiedBy(item: Shape): boolean {
    return item.name === this.name; // true, если имена совпали
  }
}
