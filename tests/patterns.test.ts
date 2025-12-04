import { Rectangle } from '../src/entities/Rectangle.js';
import { Pyramid } from '../src/entities/Pyramid.js';
import { Point } from '../src/entities/Point.js';
import { Warehouse } from '../src/patterns/observer/Warehouse.js';
import { ByFirstQuadrantSpecification } from '../src/patterns/specification/ByFirstQuadrantSpecification.js';
import { ByAreaRangeSpecification } from '../src/patterns/specification/ByAreaRangeSpecification.js';
import { ByPerimeterRangeSpecification } from '../src/patterns/specification/ByPerimeterRangeSpecification.js';
import { ByDistanceFromOriginSpecification } from '../src/patterns/specification/ByDistanceFromOriginSpecification.js';
import { AreaComparator } from '../src/patterns/comparator/AreaComparator.js';
import { PerimeterComparator } from '../src/patterns/comparator/PerimeterComparator.js';
import { FirstPointXComparator } from '../src/patterns/comparator/FirstPointXComparator.js';
import { ShapeRepository } from '../src/patterns/repository/ShapeRepository.js';

describe('Specification and Comparator Patterns', () => {
  let warehouse: Warehouse;
  let repository: ShapeRepository;
  let rect1: Rectangle;
  let rect2: Rectangle;
  let rect3: Rectangle;
  let pyr1: Pyramid;

  beforeAll(() => {
    warehouse = Warehouse.getInstance();
    warehouse.clear();
    repository = new ShapeRepository();

    // Фигуры для тестов
    rect1 = new Rectangle(
      'r1',
      'Rect A',
      new Point(0, 0),
      new Point(4, 0),
      new Point(4, 3),
      new Point(0, 3)
    ); // Area: 12, Perimeter: 14, Quadrant 1

    rect2 = new Rectangle(
      'r2',
      'Rect B',
      new Point(1, 1),
      new Point(6, 1),
      new Point(6, 4),
      new Point(1, 4)
    ); // Area: 15, Perimeter: 16, Quadrant 1

    rect3 = new Rectangle(
      'r3',
      'Rect C',
      new Point(-2, -1),
      new Point(2, -1),
      new Point(2, 2),
      new Point(-2, 2)
    ); // Area: 12, Perimeter: 14, NOT Quadrant 1

    pyr1 = new Pyramid(
      'p1',
      'Pyramid A',
      new Point(1.5, 1.5, 4), // Вершина
      new Point(0, 0, 0),
      new Point(3, 0, 0),
      new Point(3, 3, 0),
      new Point(0, 3, 0)
    ); // Volume: 12, Area: ~31.42

    repository.add(rect1);
    repository.add(rect2);
    repository.add(rect3);
    repository.add(pyr1);
  });

  // --- Specification Tests ---

  describe('Specifications', () => {
    test('ByFirstQuadrantSpecification should find only figures in Q1', () => {
      const spec = new ByFirstQuadrantSpecification(); // Создаем спецификацию
      const found = repository.findBySpecification(spec); // Ищем фигуры в первом квадранте
      expect(found.length).toBe(3); // rect1, rect2, pyr1
      expect(found.some(s => s.id === 'r3')).toBe(false); // rect3 не найден
    });

    test('ByAreaRangeSpecification should find figures with area 10-13', () => {
      const spec = new ByAreaRangeSpecification(10, 13);
      const found = repository.findBySpecification(spec);
      expect(found.length).toBe(2); // rect1, rect3
      expect(found.some(s => s.id === 'r2')).toBe(false);
    });

    test('ByPerimeterRangeSpecification should find figures with perimeter 15-17', () => {
      const spec = new ByPerimeterRangeSpecification(15, 17);
      const found = repository.findBySpecification(spec);
      expect(found.length).toBe(1); // rect2
      expect(found[0].id).toBe('r2');
    });

    test('ByDistanceFromOriginSpecification should find figures with points near origin (0-5)', () => {
      const spec = new ByDistanceFromOriginSpecification(0, 5);
      const found = repository.findBySpecification(spec);
      expect(found.length).toBe(4); // Все фигуры имеют точки в этом диапазоне
    });

    test('Composite Specification (AND) should work correctly', () => {
      // Q1 AND Area 10-13 => rect1
      const specQ1 = new ByFirstQuadrantSpecification();
      const specArea = new ByAreaRangeSpecification(10, 13);
      const combined = specQ1.and(specArea);
      const found = repository.findBySpecification(combined);
      expect(found.length).toBe(1);
      expect(found[0].id).toBe('r1');
    });

    test('Composite Specification (NOT) should work correctly', () => {
      // NOT Q1 => rect3
      const specQ1 = new ByFirstQuadrantSpecification();
      const notQ1 = specQ1.not();//"фигура НЕ находится полностью в первом квадранте"
      const found = repository.findBySpecification(notQ1);
      expect(found.length).toBe(1);
      expect(found[0].id).toBe('r3');
    });
  });

  // --- Comparator Tests ---

  describe('Comparators', () => {
    // const allShapes = repository.findAll(); // Переменная не используется

    test('AreaComparator should sort by area (12, 12, 15, ~31.42)', () => {
      const sorted = repository.sort(new AreaComparator());
      // rect1 (12), rect3 (12), rect2 (15), pyr1 (~31.42)
      expect(sorted[0].id).toBe('r1');
      expect(sorted[1].id).toBe('r3');
      expect(sorted[2].id).toBe('r2');
      expect(sorted[3].id).toBe('p1');
    });

    test('PerimeterComparator should sort by perimeter (14, 14, 16, 0)', () => {
      const sorted = repository.sort(new PerimeterComparator());
      // pyr1 (0), rect1 (14), rect3 (14), rect2 (16)
      expect(sorted[0].id).toBe('p1');
      expect(sorted[3].id).toBe('r2');
    });

    test('FirstPointXComparator should sort by X-coordinate (0, 1, -2, 0)', () => {
      const sorted = repository.sort(new FirstPointXComparator());
      // rect3 (-2), rect1 (0), pyr1 (0), rect2 (1)
      expect(sorted[0].id).toBe('r3');
      expect(sorted[3].id).toBe('r2');
    });
  });
});
