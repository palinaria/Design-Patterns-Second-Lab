import { Rectangle } from '../src/entities/Rectangle.js';
import { Point } from '../src/entities/Point.js';
import { RectangleService } from '../src/services/RectangleService.js';
import { RectangleValidator } from '../src/validators/RectangleValidator.js';
import { RectangleFactory } from '../src/factories/RectangleFactory.js';

describe('Rectangle Tests', () => {
  let rectangleService: RectangleService;
  let rectangleValidator: RectangleValidator;
  let rectangleFactory: RectangleFactory;

  beforeEach(() => {
    // Перед каждым тестом создаем новые экземпляры сервисов и фабрики
    rectangleService = new RectangleService();
    rectangleValidator = new RectangleValidator();
    rectangleFactory = new RectangleFactory();
  });

  // ===== Тесты вычисления площади и периметра =====
  describe('Area and Perimeter Calculations', () => {
    test('should calculate area and perimeter correctly for 3x4 rectangle', () => {
      // Создаем прямоугольник 3x4
      const rect = new Rectangle(
          'test1',
          'Rectangle',
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 3, 0),
          new Point(0, 3, 0),
      );

      const area = rectangleService.calculateArea(rect); // Площадь = 3*4
      const perimeter = rectangleService.calculatePerimeter(rect); // Периметр = 2*(3+4)

      expect(area).toBeCloseTo(12, 2);
      expect(perimeter).toBeCloseTo(14, 2);
      expect(area).toBeGreaterThan(0);
      expect(perimeter).toBeGreaterThan(0);
    });

    test('should calculate area and perimeter correctly for square 5x5', () => {
      const rect = new Rectangle(
          'test2',
          'Square',
          new Point(0, 0, 0),
          new Point(5, 0, 0),
          new Point(5, 5, 0),
          new Point(0, 5, 0),
      );

      const area = rectangleService.calculateArea(rect);
      const perimeter = rectangleService.calculatePerimeter(rect);

      expect(area).toBeCloseTo(25, 2);
      expect(perimeter).toBeCloseTo(20, 2);
      expect(area).toBe(25);
      expect(perimeter).toBe(20);
    });
  });

  // ===== Тесты валидации прямоугольника =====
  describe('Rectangle Validation', () => {
    test('should validate that points form a rectangle', () => {
      const points = [
        new Point(0, 0, 0),
        new Point(4, 0, 0),
        new Point(4, 3, 0),
        new Point(0, 3, 0),
      ];

      const isValid = rectangleValidator.validateRectangle(points); // Проверка, что точки образуют прямоугольник
      expect(isValid).toBe(true);
    });

    test('should detect collinear points (invalid rectangle)', () => {
      const points = [
        new Point(0, 0, 0),
        new Point(2, 0, 0),
        new Point(4, 0, 0),
        new Point(6, 0, 0),
      ];

      const isValid = rectangleValidator.validateRectangle(points); // Все точки на одной линии
      expect(isValid).toBe(false);
    });
  });

  // ===== Проверка выпуклости =====
  describe('Convex Quadrilateral Check', () => {
    test('should identify convex quadrilateral', () => {
      const points = [
        new Point(0, 0, 0),
        new Point(4, 0, 0),
        new Point(4, 3, 0),
        new Point(0, 3, 0),
      ];

      const isConvex = rectangleValidator.isConvex(points); // Проверка выпуклости
      expect(isConvex).toBe(true);
    });
  });

  // ===== Проверка на квадрат =====
  describe('Square Check', () => {
    test('should identify square correctly', () => {
      const square = new Rectangle(
          'square1',
          'Square',
          new Point(0, 0, 0),
          new Point(5, 0, 0),
          new Point(5, 5, 0),
          new Point(0, 5, 0),
      );

      const isSquare = rectangleService.isSquare(square); // Проверка, что стороны равны
      expect(isSquare).toBe(true);
    });

    test('should identify non-square rectangle', () => {
      const rect = new Rectangle(
          'rect1',
          'Rectangle',
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 3, 0),
          new Point(0, 3, 0),
      );

      const isSquare = rectangleService.isSquare(rect);
      expect(isSquare).toBe(false);
    });
  });

  // ===== Проверка ромба =====
  describe('Rhombus Check', () => {
    test('should identify rhombus (square is a rhombus)', () => {
      const square = new Rectangle(
          'rhombus1',
          'Rhombus',
          new Point(0, 0, 0),
          new Point(5, 0, 0),
          new Point(5, 5, 0),
          new Point(0, 5, 0),
      );

      const isRhombus = rectangleService.isRhombus(square); // Все стороны равны
      expect(isRhombus).toBe(true);
    });

    test('should identify non-rhombus rectangle', () => {
      const rect = new Rectangle(
          'rect2',
          'Rectangle',
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 3, 0),
          new Point(0, 3, 0),
      );

      const isRhombus = rectangleService.isRhombus(rect);
      expect(isRhombus).toBe(false);
    });
  });

  // ===== Проверка трапеции =====
  describe('Trapezoid Check', () => {
    test('should identify trapezoid (rectangle is a trapezoid)', () => {
      const rect = new Rectangle(
          'trap1',
          'Trapezoid',
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 3, 0),
          new Point(0, 3, 0),
      );

      const isTrapezoid = rectangleService.isTrapezoid(rect); // Прямоугольник можно считать частным случаем трапеции
      expect(isTrapezoid).toBe(true);
    });
  });

  // ===== Тесты фабрики (Factory Pattern) =====
  describe('Factory Pattern', () => {
    test('should create rectangle from valid data', () => {
      const data = ['0', '0', '0', '4', '0', '0', '4', '3', '0', '0', '3', '0'];
      const rect = rectangleFactory.createFromData(data); // Создаем через фабрику

      expect(rect).toBeInstanceOf(Rectangle);
      expect(rect.id).toContain('rect_');
      expect(rect.name).toBe('Rectangle');
      expect(rect.getPoints()).toHaveLength(4);
    });

    test('should throw error for invalid data', () => {
      const invalidData = ['2a', '0', '0', '6', '0', '0', '6', '4', '0', '2', '4', '0'];
      expect(() => rectangleFactory.createFromData(invalidData)).toThrow(); // Некорректные числа
    });

    test('should throw error for insufficient data', () => {
      const insufficientData = ['0', '0', '0', '3', '0', '0'];
      expect(() => rectangleFactory.createFromData(insufficientData)).toThrow(); // Мало координат
    });
  });
});
