import { ObservableShape } from './ObservableShape.js';


export abstract class Shape {
  constructor(
    public readonly id: string,
    public readonly name: string,
  ) {}


  private observableWrapper: ObservableShape | null = null;// Пока она null, уведомления не будут отправляться.


  public setObservableWrapper(wrapper: ObservableShape): void {
    this.observableWrapper = wrapper;
  }

  public notifyObservers(): void {
    this.observableWrapper?.notify();
  }
}
