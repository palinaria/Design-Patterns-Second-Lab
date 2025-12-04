export class Shape {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    observableWrapper = null; // Пока она null, уведомления не будут отправляться.
    setObservableWrapper(wrapper) {
        this.observableWrapper = wrapper;
    }
    notifyObservers() {
        this.observableWrapper?.notify();
    }
}
//# sourceMappingURL=Shape.js.map