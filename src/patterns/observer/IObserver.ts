import { Shape } from '../../entities/Shape.js';

// Интерфейс для паттерна Observer.

export interface IObserver {
 // Метод, вызываемый наблюдаемым объектом для уведомления наблюдателя.
  update(subject: Shape): void;
}

// Интерфейс для паттерна Observer (Наблюдаемый).
export interface IObservable {
 // Добавляет наблюдателя в список подписки.

  attach(observer: IObserver): void;

  // Удаляет наблюдателя из списка подписки.
  detach(observer: IObserver): void;

  // Уведомляет всех подписанных наблюдателей об изменении.
  notify(): void;
}

// Обновление метрик автоматически:
// Метод notify() позволяет фигуре сообщать Warehouse о том, что её параметры изменились.
