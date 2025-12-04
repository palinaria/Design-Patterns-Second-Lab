import { Shape } from '../../entities/Shape.js';
import { ObservableShape } from '../../entities/ObservableShape.js';
import { ISpecification } from '../specification/ISpecification.js';
import { Warehouse } from '../observer/Warehouse.js';
import { IComparator } from '../comparator/IComparator.js';
import { logger } from '../../utils/logger.js';

// Repository Pattern
export class ShapeRepository {

  // Хранилище фигур: ключ - ID фигуры, значение - ObservableShape.

  private shapes: Map<string, ObservableShape> = new Map();

  // Ссылка на единственный экземпляр Warehouse (Singleton).

  private warehouse: Warehouse = Warehouse.getInstance();

  /**
   * @method add
   * @description Добавляет фигуру в репозиторий.
   * Фигура оборачивается в ObservableShape, и Warehouse подписывается на ее обновления.
   */
  public add(shape: Shape): void {
    if (this.shapes.has(shape.id)) {
      logger.warn(`Repository: Фигура с ID ${shape.id} уже существует. Пропуск.`);
      return;
    }

    // Оборачиваем фигуру для поддержки паттерна Observer
    const observableShape = new ObservableShape(shape);

    //! !!!!!!!!! Устанавливаем ссылку на обертку в самой фигуре
    shape.setObservableWrapper(observableShape);

    // Warehouse (Observer) подписывается на обновления фигуры
    observableShape.attach(this.warehouse);
    
    this.shapes.set(shape.id, observableShape);//Добавляем фигуру в репозиторий Map под её ID.
    
    // Вызываем первое обновление, чтобы Warehouse вычислил метрики
    observableShape.notify(); 
    
    logger.info(`Repository: Фигура ${shape.name} (ID: ${shape.id}) добавлена.`);
  }

  /**
   * @method remove
   * @description Удаляет фигуру из репозитория.
   * @param {string} id - ID фигуры для удаления.
   * @returns {boolean} true, если фигура была удалена, иначе false.
   */
  public remove(id: string): boolean {
    const shape = this.shapes.get(id);
    if (shape) {
      // Отписываем Warehouse от обновлений (опционально, но хорошая практика)
      shape.detach(this.warehouse);
      this.shapes.delete(id);
      logger.info(`Repository: Фигура с ID ${id} удалена.`);
      return true;
    }
    logger.warn(`Repository: Фигура с ID ${id} не найдена для удаления.`);
    return false;
  }

  // Находит фигуру по ее ID.

  public findById(id: string): Shape | undefined {
    return this.shapes.get(id)?.getShape();
  }

 // Возвращает все фигуры в репозитории.

  public findAll(): Shape[] {
    return Array.from(this.shapes.values()).map(obs => obs.getShape());
  }


  // Находит фигуры, удовлетворяющие заданной спецификации (Паттерн Specification).
  public findBySpecification(spec: ISpecification<Shape>): Shape[] {
    logger.info('Repository: Поиск фигур по спецификации.');
    return this.findAll().filter(shape => spec.isSatisfiedBy(shape));
  }

  // Сортирует фигуры с использованием заданного компаратора (Паттерн Comparator).

  public sort(comparator: IComparator<Shape>): Shape[] {
    logger.info('Repository: Сортировка фигур по компаратору.');
    // Используем slice() для создания копии массива, чтобы не изменять исходный порядок
    return this.findAll().slice().sort((a, b) => comparator.compare(a, b));
  }
}
