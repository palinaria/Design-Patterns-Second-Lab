import { Pyramid } from '../src/entities/Pyramid.js';
import { Point } from '../src/entities/Point.js';
import { PyramidService } from '../src/services/PyramidService.js';
import { PyramidValidator } from '../src/validators/PyramidValidator.js';
import { PyramidFactory } from '../src/factories/PyramidFactory.js';

describe('Pyramid Tests', () => {
  let pyramidService: PyramidService;
  let pyramidValidator: PyramidValidator;
  let pyramidFactory: PyramidFactory;

  beforeEach(() => {
    // Создаем новые экземпляры сервисов и фабрики перед каждым тестом
    pyramidService = new PyramidService();
    pyramidValidator = new PyramidValidator();
    pyramidFactory = new PyramidFactory();
  });

  // Тесты на вычисление объема и площади поверхности
  describe('Volume and Surface Area Calculations', () => {
    test('should calculate volume and surface area correctly', () => {
      // Создаем пирамиду с вершиной (2,2,5)
      const pyramid = new Pyramid(
          'test1',
          'Pyramid',
          new Point(2, 2, 5),
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 4, 0),
          new Point(0, 4, 0),
      );

      const volume = pyramidService.calculateVolume(pyramid); // Формула V
      const surfaceArea = pyramidService.calculateSurfaceArea(pyramid); // S

      expect(volume).toBeGreaterThan(0);
      expect(surfaceArea).toBeGreaterThan(0);
      expect(volume).toBeCloseTo(26.67, 1);
      expect(surfaceArea).toBeGreaterThan(volume);
    });

    test('should calculate volume correctly for pyramid with base 6x6 and height 6', () => {
      const pyramid = new Pyramid(
          'test2',
          'Pyramid',
          new Point(3, 3, 6),
          new Point(0, 0, 0),
          new Point(6, 0, 0),
          new Point(6, 6, 0),
          new Point(0, 6, 0),
      );

      const volume = pyramidService.calculateVolume(pyramid);
      expect(volume).toBeCloseTo(72, 1); // Проверка объема 1/3*6*6*6 = 72
      expect(volume).toBeGreaterThan(0);
    });
  });

  // ===== Тесты на валидацию пирамиды =====
  describe('Pyramid Validation', () => {
    test('should validate that points form a pyramid', () => {
      const apex = new Point(2, 2, 5);
      const basePoints = [
        new Point(0, 0, 0),
        new Point(4, 0, 0),
        new Point(4, 4, 0),
        new Point(0, 4, 0),
      ];

      const isValid = pyramidValidator.validatePyramid(apex, basePoints); // Проверяем, что вершина не лежит на плоскости основания

      expect(isValid).toBe(true);
    });

    test('should detect invalid pyramid (base not on same plane)', () => {
      const apex = new Point(2, 2, 5);
      const basePoints = [
        new Point(0, 0, 0),
        new Point(4, 0, 0),
        new Point(4, 4, 1), // Одна точка выше плоскости
        new Point(0, 4, 0),
      ];

      const isValid = pyramidValidator.validatePyramid(apex, basePoints);
      expect(isValid).toBe(false); // База должна быть плоской
    });

    test('should detect invalid pyramid (apex on base plane)', () => {
      const apex = new Point(2, 2, 0); // Вершина на плоскости базы
      const basePoints = [
        new Point(0, 0, 0),
        new Point(4, 0, 0),
        new Point(4, 4, 0),
        new Point(0, 4, 0),
      ];

      const isValid = pyramidValidator.validatePyramid(apex, basePoints);
      expect(isValid).toBe(false); // Вершина не должна быть на базе
    });
  });

  // ===== Тесты проверки основания на координатной плоскости =====
  describe('Base on Coordinate Plane Check', () => {
    test('should detect base on z=0 coordinate plane', () => {
      const pyramid = new Pyramid(
          'test3',
          'Pyramid',
          new Point(2, 2, 5),
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 4, 0),
          new Point(0, 4, 0),
      );

      const isOnPlane = pyramidService.isBaseOnCoordinatePlane(pyramid); // Проверка, лежит ли база на z=0
      expect(isOnPlane).toBe(true);
    });

    test('should detect base not on coordinate plane', () => {
      const pyramid = new Pyramid(
          'test4',
          'Pyramid',
          new Point(2, 2, 7),
          new Point(0, 0, 2),
          new Point(4, 0, 2),
          new Point(4, 4, 2),
          new Point(0, 4, 2),
      );

      const isOnPlane = pyramidService.isBaseOnCoordinatePlane(pyramid);
      expect(isOnPlane).toBe(false); // База выше координатной плоскости
    });
  });

  // ===== Тесты расчета отношения объемов при разрезе плоскостью z=const =====
  describe('Volume Ratio Calculation', () => {
    test('should calculate volume ratio when cut by coordinate plane', () => {
      const pyramid = new Pyramid(
          'test5',
          'Pyramid',
          new Point(2, 2, 6),
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 4, 0),
          new Point(0, 4, 0),
      );

      const ratio = pyramidService.calculateVolumeRatio(pyramid, 3); // Объем ниже и выше плоскости z=3

      expect(ratio.upper).toBeGreaterThan(0);
      expect(ratio.lower).toBeGreaterThan(0);
      expect(ratio.upper + ratio.lower).toBeCloseTo(1, 2);
      expect(ratio.lower).toBeCloseTo(0.125, 2); // (3/6)^3 = 0.125
    });

    test('should return correct ratio when plane is at base', () => {
      const pyramid = new Pyramid(
          'test6',
          'Pyramid',
          new Point(2, 2, 6),
          new Point(0, 0, 0),
          new Point(4, 0, 0),
          new Point(4, 4, 0),
          new Point(0, 4, 0),
      );

      const ratio = pyramidService.calculateVolumeRatio(pyramid, 0); // Плоскость на уровне базы

      expect(ratio.upper).toBeCloseTo(0, 2);
      expect(ratio.lower).toBeCloseTo(1, 2);
    });
  });

  // ===== Тесты фабрики (Factory Pattern) =====
  describe('Factory Pattern', () => {
    test('should create pyramid from valid data', () => {
      const data = ['2', '2', '5', '0', '0', '0', '4', '0', '0', '4', '4', '0', '0', '4', '0'];

      const pyramid = pyramidFactory.createFromData(data); // Создание пирамиды через фабрику

      expect(pyramid).toBeInstanceOf(Pyramid);
      expect(pyramid.id).toContain('pyramid_');
      expect(pyramid.name).toBe('Pyramid');
      expect(pyramid.getBasePoints()).toHaveLength(4);
    });

    test('should throw error for invalid data', () => {
      const invalidData = ['5a', '5', '10', '0', '0', '0', '10', '0', '0', '10', '10', '0', '0', '10', '0'];

      expect(() => pyramidFactory.createFromData(invalidData)).toThrow(); // Некорректные числа
    });

    test('should throw error for insufficient data', () => {
      const insufficientData = ['0', '0', '3', '-1', '-1', '0', '1', '-1', '0'];

      expect(() => pyramidFactory.createFromData(insufficientData)).toThrow(); // Мало координат
    });
  });
});
