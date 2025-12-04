import { BaseSpecification } from './BaseSpecification.js';
/**
 * @class ByIdSpecification
 * @description Спецификация для поиска фигуры по её уникальному ID.
 */
export class ByIdSpecification extends BaseSpecification {
    /** Храним ID, который нужно найти */
    id;
    constructor(id) {
        super();
        this.id = id;
    }
    /**
     * Проверяет, совпадает ли ID фигуры с нужным ID
     */
    isSatisfiedBy(item) {
        return item.id === this.id; // возвращает true, если ID совпал
    }
}
//# sourceMappingURL=ByIdSpecification.js.map