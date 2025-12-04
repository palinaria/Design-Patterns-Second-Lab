import { IObserver } from './IObserver.js';
import { Shape } from '../../entities/Shape.js';
import { ShapeCalculator } from '../../services/ShapeCalculator.js';
import { logger } from '../../utils/logger.js';

// Структура для хранения вычисленных метрик фигуры.

export interface ShapeMetrics {
  shapeId: string;
  shapeName: string;
  area: number;
  perimeter: number;
  volume: number;
  lastUpdated: Date;
}

export class Warehouse implements IObserver {
  // Единственный экземпляр класса (для Singleton).

  private static instance: Warehouse | null = null;// static поле принадлежит самому классу, а не экземпляру. Это нужно для реализации Singleton.
  // единственную переменную, которая будет хранить единственный экземпляр Warehouse.

  private metrics: Map<string, ShapeMetrics> = new Map();// ключ - ID фигуры, значение - метрики.Создаем пустую карту


  private calculator: ShapeCalculator = new ShapeCalculator();//экземпляр сервиса ShapeCalculator.


  //Singletone
  private constructor() {
    logger.info('Warehouse: Инициализация единственного экземпляра (Singleton).');
  }
  public static getInstance(): Warehouse {
    if (!Warehouse.instance) {
      Warehouse.instance = new Warehouse();
    }
    return Warehouse.instance;
  }

  // Метод Observer. Вызывается, когда наблюдаемая фигура меняется.

  public update(subject: Shape): void {
    logger.info(`Warehouse: Получено уведомление об изменении фигуры ID: ${subject.id}. Пересчет метрик.`);
    
    const area = this.calculator.calculateArea(subject);
    const perimeter = this.calculator.calculatePerimeter(subject);
    const volume = this.calculator.calculateVolume(subject);

    const newMetrics: ShapeMetrics = {
      shapeId: subject.id,
      shapeName: subject.name,
      area: area,
      perimeter: perimeter,
      volume: volume,
      lastUpdated: new Date(),
    };

    this.metrics.set(subject.id, newMetrics);// set добавляет или обновляет запись.ключ — ID фигуры, а значение — объект с метриками.
    logger.info(`Warehouse: Метрики для ${subject.name} (ID: ${subject.id}) обновлены. Площадь: ${area.toFixed(2)}.`);
  }

  // Получает метрики фигуры по ее ID.

  public getMetrics(id: string): ShapeMetrics | undefined {
    return this.metrics.get(id);
  }

  // Получает все хранящиеся метрики ввиде массива

  public getAllMetrics(): ShapeMetrics[] {
    return Array.from(this.metrics.values());
  }

  // полностью очищает хранилище метрик
  public clear(): void {
    this.metrics.clear();
  }
}
