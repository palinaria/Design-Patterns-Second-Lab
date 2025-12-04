import { Shape } from '../../entities/Shape.js';

// Интерфейс для паттерна Specification. Определяет контракт для
 // проверки соответствия объекта (фигуры) заданному критерию.
export interface ISpecification<T extends Shape> {

  isSatisfiedBy(item: T): boolean;

  and(other: ISpecification<T>): ISpecification<T>;

  or(other: ISpecification<T>): ISpecification<T>;

  not(): ISpecification<T>;
}
