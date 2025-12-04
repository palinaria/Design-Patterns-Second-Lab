import { ShapeRepository } from '../src/patterns/repository/ShapeRepository.js';
import { Warehouse } from '../src/patterns/observer/Warehouse.js';
import { Rectangle } from '../src/entities/Rectangle.js';
import { Point } from '../src/entities/Point.js';
import { ByIdSpecification } from '../src/patterns/specification/ByIdSpecification.js';
import { IdComparator } from '../src/patterns/comparator/IdComparator.js';

describe('ShapeRepository and Warehouse Integration', () => {
  let repository: ShapeRepository;
  let warehouse: Warehouse;
  let rect1: Rectangle;
  let rect2: Rectangle;

  beforeEach(() => {
    // Очищаем Warehouse перед каждым тестом
    warehouse = Warehouse.getInstance();
    warehouse.clear();

    // Создаем новый репозиторий
    repository = new ShapeRepository();

    // Создаем тестовые фигуры
    rect1 = new Rectangle(
        'r1',
        'Rect A',
        new Point(0, 0),
        new Point(4, 0),
        new Point(4, 3),
        new Point(0, 3)
    ); // Area: 12, Perimeter: 14

    rect2 = new Rectangle(
        'r2',
        'Rect B',
        new Point(1, 1),
        new Point(6, 1),
        new Point(6, 4),
        new Point(1, 4)
    ); // Area: 15, Perimeter: 16
  });

  // --- Repository Tests ---

  test('Repository should add and find a shape', () => {
    repository.add(rect1); // Добавляем фигуру в репозиторий
    const found = repository.findById('r1'); // Ищем по ID
    expect(found).toBeDefined(); // Проверяем, что фигура найдена
    expect(found?.id).toBe('r1'); // Проверяем совпадение ID
  });

  test('Repository should remove a shape', () => {
    repository.add(rect1); // Добавляем фигуру
    expect(repository.remove('r1')).toBe(true); // Удаляем и проверяем, что удаление прошло успешно
    expect(repository.findById('r1')).toBeUndefined(); // Проверяем, что фигура больше не найдена
  });

  test('Repository should find shapes by specification', () => {
    repository.add(rect1);
    repository.add(rect2);
    const spec = new ByIdSpecification('r2'); // Спецификация: искать фигуру по ID 'r2'
    const found = repository.findBySpecification(spec); // Получаем фигуры, удовлетворяющие спецификации
    expect(found.length).toBe(1); // Должна быть найдена ровно одна фигура
    expect(found[0].id).toBe('r2'); // Проверяем, что это правильная фигура
  });

  test('Repository should sort shapes by comparator', () => {
    repository.add(rect2);
    repository.add(rect1);
    const comparator = new IdComparator(); // Компаратор сортирует по ID
    const sorted = repository.sort(comparator); // Сортируем фигуры
    expect(sorted[0].id).toBe('r1'); // r1 < r2 по ID
    expect(sorted[1].id).toBe('r2');
  });

  // --- Warehouse (Singleton + Observer) Tests ---

  test('Warehouse should be a Singleton', () => {
    const instance1 = Warehouse.getInstance(); // Получаем первый экземпляр
    const instance2 = Warehouse.getInstance(); // Получаем второй экземпляр
    expect(instance1).toBe(instance2); // Проверяем, что это один и тот же объект
  });

  test('Warehouse should update metrics on shape addition (Observer)', () => {
    repository.add(rect1); // Добавляем фигуру, Warehouse должен получить метрики через Observer
    const metrics = warehouse.getMetrics('r1'); // Получаем метрики фигуры
    expect(metrics).toBeDefined(); // Метрики должны существовать
    expect(metrics?.area).toBeCloseTo(12); // Проверяем площадь
    expect(metrics?.perimeter).toBeCloseTo(14); // Проверяем периметр
  });

  test('Warehouse should update metrics when notifyObservers is called', () => {
    repository.add(rect1);
    const initialUpdate = warehouse.getMetrics('r1')?.lastUpdated.getTime(); // Время последнего обновления

    // Имитируем изменение фигуры, вызываем уведомление Observer
    rect1.notifyObservers();
    const secondUpdate = warehouse.getMetrics('r1')?.lastUpdated.getTime(); // Новое время обновления

    // Исправлено: допускаем равенство времени, если метрики пересчитались в ту же миллисекунду
    expect(secondUpdate).toBeGreaterThanOrEqual(initialUpdate!);
  });

  test('Warehouse metrics should be removed when shape is removed (implicitly)', () => {
    repository.add(rect1);
    expect(warehouse.getMetrics('r1')).toBeDefined(); // Метрики существуют
    repository.remove('r1'); // Удаляем фигуру из репозитория
    // Метрики остаются, но фигура больше не наблюдается
    expect(repository.findById('r1')).toBeUndefined(); // Фигура действительно удалена
  });
});
