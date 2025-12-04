import { ObservableShape } from './ObservableShape.js';
export declare abstract class Shape {
    readonly id: string;
    readonly name: string;
    constructor(id: string, name: string);
    private observableWrapper;
    setObservableWrapper(wrapper: ObservableShape): void;
    notifyObservers(): void;
}
//# sourceMappingURL=Shape.d.ts.map