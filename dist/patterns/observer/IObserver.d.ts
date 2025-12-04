import { Shape } from '../../entities/Shape.js';
export interface IObserver {
    update(subject: Shape): void;
}
export interface IObservable {
    attach(observer: IObserver): void;
    detach(observer: IObserver): void;
    notify(): void;
}
//# sourceMappingURL=IObserver.d.ts.map