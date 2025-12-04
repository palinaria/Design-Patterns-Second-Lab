import { BaseSpecification } from './BaseSpecification.js';
/**
 * @class ByNameSpecification
 * @description Спецификация для поиска фигуры по её имени.
 */
export class ByNameSpecification extends BaseSpecification {
    /** Храним имя, которое нужно найти */
    name;
    constructor(name) {
        super();
        this.name = name;
    }
    /**
     * Проверяет, совпадает ли имя фигуры с нужным именем
     */
    isSatisfiedBy(item) {
        return item.name === this.name; // true, если имена совпали
    }
}
//# sourceMappingURL=ByNameSpecification.js.map