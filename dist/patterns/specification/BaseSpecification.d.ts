import { ISpecification } from './ISpecification.js';
import { Shape } from '../../entities/Shape.js';
/**
 * Абстрактный базовый класс для всех спецификаций.
 * Реализует комбинирование через AND, OR, NOT.
 */
export declare abstract class BaseSpecification<T extends Shape> implements ISpecification<T> {
    /** Проверяет, удовлетворяет ли объект критерию (реализуется в дочерних классах). */
    abstract isSatisfiedBy(item: T): boolean;
    /** Возвращает новую спецификацию: текущая AND другая. */
    and(other: ISpecification<T>): ISpecification<T>;
    /** Возвращает новую спецификацию: текущая OR другая. */
    or(other: ISpecification<T>): ISpecification<T>;
    /** Возвращает новую спецификацию: НЕ текущая. */
    not(): ISpecification<T>;
}
//# sourceMappingURL=BaseSpecification.d.ts.map