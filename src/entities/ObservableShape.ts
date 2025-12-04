import { Shape } from './Shape.js';
import { IObserver, IObservable } from '../patterns/observer/IObserver.js';

// паттерн Observer / Observable.Делаем обычную фигуру наблюдаемой


export class ObservableShape implements IObservable {

  private shape: Shape; // Храним Ссылка на фигуру. кто-то мог бы напрямую изменить shape и при этом не вызвать notify()


  private observers: IObserver[] = []; // Храним список подписанных наблюдателей.

  constructor(shape: Shape) {
    this.shape = shape;// Фигура, которую нужно сделать наблюдаемой
  }

  // безопасного доступа к приватному полю shape извне класса.
  public getShape(): Shape {
    return this.shape;// Возвращает саму фигуру.
  }

  /**
   * @method attach
   * @description Добавляет наблюдателя.
   */
  public attach(observer: IObserver): void {
    const isExist = this.observers.includes(observer);
    if (isExist) {
      return console.warn('ObservableShape: Наблюдатель уже прикреплен.');
    }
    this.observers.push(observer);// добавляем в список
  }

  /**
   * @method detach
   * @description Удаляет наблюдателя.
   * @param {IObserver} observer - Наблюдатель.
   */
  public detach(observer: IObserver): void {
    const observerIndex = this.observers.indexOf(observer);
    if (observerIndex === -1) {
      return console.warn('ObservableShape: Наблюдатель не найден.');
    }
    this.observers.splice(observerIndex, 1);
  }

  /**
   * @method notify
   * @description Уведомляет всех наблюдателей о том, что фигура изменилась.
   * В нашем случае, это вызывает пересчет метрик в Warehouse.
   */
  public notify(): void {
    for (const observer of this.observers) {
      observer.update(this.shape);
    }
  }

  /**
   * @method triggerUpdate
   * @description Метод, который можно вызвать извне, чтобы инициировать уведомление.
   * Например, после изменения координат фигуры.
   */
  public triggerUpdate(): void {
    this.notify();
  }
}
