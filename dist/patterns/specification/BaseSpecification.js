/**
 * Абстрактный базовый класс для всех спецификаций.
 * Реализует комбинирование через AND, OR, NOT.
 */
export class BaseSpecification {
    /** Возвращает новую спецификацию: текущая AND другая. */
    and(other) {
        const self = this;
        return new class extends BaseSpecification {
            isSatisfiedBy(item) {
                return self.isSatisfiedBy(item) && other.isSatisfiedBy(item);
            }
        };
    }
    /** Возвращает новую спецификацию: текущая OR другая. */
    or(other) {
        const self = this;
        return new class extends BaseSpecification {
            isSatisfiedBy(item) {
                return self.isSatisfiedBy(item) || other.isSatisfiedBy(item);
            }
        };
    }
    /** Возвращает новую спецификацию: НЕ текущая. */
    not() {
        const self = this;
        return new class extends BaseSpecification {
            isSatisfiedBy(item) {
                return !self.isSatisfiedBy(item);
            }
        };
    }
}
//# sourceMappingURL=BaseSpecification.js.map