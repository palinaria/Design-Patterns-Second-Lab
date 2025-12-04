import { Shape } from '../../entities/Shape.js';
import { ISpecification } from '../specification/ISpecification.js';
import { IComparator } from '../comparator/IComparator.js';
export declare class ShapeRepository {
    private shapes;
    private warehouse;
    /**
     * @method add
     * @description Добавляет фигуру в репозиторий.
     * Фигура оборачивается в ObservableShape, и Warehouse подписывается на ее обновления.
     */
    add(shape: Shape): void;
    /**
     * @method remove
     * @description Удаляет фигуру из репозитория.
     * @param {string} id - ID фигуры для удаления.
     * @returns {boolean} true, если фигура была удалена, иначе false.
     */
    remove(id: string): boolean;
    findById(id: string): Shape | undefined;
    findAll(): Shape[];
    findBySpecification(spec: ISpecification<Shape>): Shape[];
    sort(comparator: IComparator<Shape>): Shape[];
}
//# sourceMappingURL=ShapeRepository.d.ts.map