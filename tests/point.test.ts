import { Point } from '../src/entities/Point.js';

describe('Point Tests', () => {

  // Тесты на создание точек
  describe('Point Creation', () => {

    // Проверка создания 2D точки (z по умолчанию = 0)
    test('should create 2D point with z=0 by default', () => {
      const point = new Point(3, 4);

      expect(point.x).toBe(3); // x координата
      expect(point.y).toBe(4); // y координата
      expect(point.z).toBe(0); // z координата по умолчанию
    });

    // Проверка создания 3D точки с указанной z координатой
    test('should create 3D point with specified z coordinate', () => {
      const point = new Point(3, 4, 5);

      expect(point.x).toBe(3);
      expect(point.y).toBe(4);
      expect(point.z).toBe(5);
    });
  });

  // Тесты на вычисление расстояния между точками
  describe('Distance Calculation', () => {

    // Расстояние между двумя 2D точками
    test('should calculate distance between two 2D points', () => {
      const p1 = new Point(0, 0);
      const p2 = new Point(3, 4);

      const distance = p1.distanceTo(p2);

      expect(distance).toBeCloseTo(5, 2); // 3-4-5 треугольник
      expect(distance).toBeGreaterThan(0); // расстояние > 0
    });

    // Расстояние между двумя 3D точками
    test('should calculate distance between two 3D points', () => {
      const p1 = new Point(0, 0, 0);
      const p2 = new Point(1, 1, 1);

      const distance = p1.distanceTo(p2);

      expect(distance).toBeCloseTo(Math.sqrt(3), 2); // √(1²+1²+1²) = √3
      expect(distance).toBeGreaterThan(0);
    });

    // Расстояние между одной и той же точкой должно быть почти 0
    test('should return zero distance for same point', () => {
      const p1 = new Point(5, 5, 5);
      const p2 = new Point(5, 5, 5);

      const distance = p1.distanceTo(p2);

      expect(distance).toBeCloseTo(0, 10); // учитывает маленькие погрешности
      expect(distance).toBeLessThan(1e-9);
    });
  });

  // Тесты на проверку равенства точек
  describe('Point Equality', () => {

    // Проверка, что одинаковые точки считаются равными
    test('should identify equal points', () => {
      const p1 = new Point(3, 4, 5);
      const p2 = new Point(3, 4, 5);

      const areEqual = p1.equals(p2);

      expect(areEqual).toBe(true);
      expect(areEqual).toBeTruthy();
    });

    // Проверка, что разные точки не равны
    test('should identify different points', () => {
      const p1 = new Point(3, 4, 5);
      const p2 = new Point(3, 4, 6);

      const areEqual = p1.equals(p2);

      expect(areEqual).toBe(false);
      expect(areEqual).toBeFalsy();
    });
  });
});
