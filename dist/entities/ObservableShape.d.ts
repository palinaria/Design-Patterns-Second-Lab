import { Shape } from './Shape.js';
import { IObserver, IObservable } from '../patterns/observer/IObserver.js';
export declare class ObservableShape implements IObservable {
    private shape;
    private observers;
    constructor(shape: Shape);
    getShape(): Shape;
    /**
     * @method attach
     * @description Добавляет наблюдателя.
     */
    attach(observer: IObserver): void;
    /**
     * @method detach
     * @description Удаляет наблюдателя.
     * @param {IObserver} observer - Наблюдатель.
     */
    detach(observer: IObserver): void;
    /**
     * @method notify
     * @description Уведомляет всех наблюдателей о том, что фигура изменилась.
     * В нашем случае, это вызывает пересчет метрик в Warehouse.
     */
    notify(): void;
    /**
     * @method triggerUpdate
     * @description Метод, который можно вызвать извне, чтобы инициировать уведомление.
     * Например, после изменения координат фигуры.
     */
    triggerUpdate(): void;
}
//# sourceMappingURL=ObservableShape.d.ts.map