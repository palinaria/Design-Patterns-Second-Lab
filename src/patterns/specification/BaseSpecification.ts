import { ISpecification } from './ISpecification.js';
import { Shape } from '../../entities/Shape.js';

/**
 * Абстрактный базовый класс для всех спецификаций.
 * Реализует комбинирование через AND, OR, NOT.
 */
export abstract class BaseSpecification<T extends Shape> implements ISpecification<T> {

  /** Проверяет, удовлетворяет ли объект критерию (реализуется в дочерних классах). */
  public abstract isSatisfiedBy(item: T): boolean;

  /** Возвращает новую спецификацию: текущая AND другая. */
  public and(other: ISpecification<T>): ISpecification<T> {
    const self = this;
    return new class extends BaseSpecification<T> {
      public isSatisfiedBy(item: T): boolean {
        return self.isSatisfiedBy(item) && other.isSatisfiedBy(item);
      }
    };
  }

  /** Возвращает новую спецификацию: текущая OR другая. */
  public or(other: ISpecification<T>): ISpecification<T> {
    const self = this;
    return new class extends BaseSpecification<T> {
      public isSatisfiedBy(item: T): boolean {
        return self.isSatisfiedBy(item) || other.isSatisfiedBy(item);
      }
    };
  }

  /** Возвращает новую спецификацию: НЕ текущая. */
  public not(): ISpecification<T> {
    const self = this;
    return new class extends BaseSpecification<T> {
      public isSatisfiedBy(item: T): boolean {
        return !self.isSatisfiedBy(item);
      }
    };
  }
}
