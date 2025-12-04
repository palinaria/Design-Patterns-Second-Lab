import { Point } from '../entities/Point.js';
import { ValidationException } from '../exceptions/CustomExceptions.js';

// Регулярка: проверяет, что строка — это число (целое или дробное)
const NUMBER_REGEX = /^-?\d+(\.\d+)?$/;

export class RectangleValidator {

  // Проверяет корректность входных данных (должно быть 12 чисел → 4 точки * 3 координаты)
  public validateInputData(data: string[]): void {
    // Если не 12 значений — ошибка формата
    if (data.length !== 12) {
      throw new ValidationException(`Expected 12 coordinates for rectangle, got ${data.length}`);
    }

    // Проверяем, что каждое значение — число
    for (const value of data) {
      if (!NUMBER_REGEX.test(value.trim())) {
        throw new ValidationException(`Invalid number format: ${value}`);
      }
    }
  }

  // Проверка, что 4 точки действительно могут образовать прямоугольник
  public validateRectangle(points: Point[]): boolean {
    // Прямоугольник обязан иметь 4 точки
    if (points.length !== 4) return false;

    // Проверяем, что среди точек нет трёх, лежащих на одной прямой
    // (если есть — фигура «ломается» и прямоугольником быть не может)
    if (
        this.areThreePointsCollinear(points[0], points[1], points[2]) ||
        this.areThreePointsCollinear(points[0], points[1], points[3]) ||
        this.areThreePointsCollinear(points[0], points[2], points[3]) ||
        this.areThreePointsCollinear(points[1], points[2], points[3])
    ) {
      return false;
    }

    return true;
  }

  // Проверяем, лежат ли три точки на одной линии
  // Формула считает «площадь» треугольника: если ≈ 0 → точки коллинеарны
  private areThreePointsCollinear(p1: Point, p2: Point, p3: Point): boolean {
    const EPSILON = 1e-10;

    // Вычисляем псевдоплощадь через векторное произведение
    const area = Math.abs(
        (p2.x - p1.x) * (p3.y - p1.y) - (p3.x - p1.x) * (p2.y - p1.y)
    );

    return area < EPSILON;
  }

  // Проверка выпуклости четырёхугольника
  public isConvex(points: Point[]): boolean {
    if (points.length !== 4) return false;

    const crossProducts: number[] = [];

    // Берём тройки последовательных точек и считаем знак векторного произведения
    for (let i = 0; i < 4; i += 1) {
      const p1 = points[i];
      const p2 = points[(i + 1) % 4];
      const p3 = points[(i + 2) % 4];

      // Два вектора: p1→p2 и p2→p3
      const v1x = p2.x - p1.x;
      const v1y = p2.y - p1.y;
      const v2x = p3.x - p2.x;
      const v2y = p3.y - p2.y;

      // Векторное произведение — определяет «поворот» фигуры
      const cross = v1x * v2y - v1y * v2x;
      crossProducts.push(cross);
    }

    // Если все знаки положительные → поворот всегда в одну сторону → выпуклая фигура
    const allPositive = crossProducts.every((cp) => cp > 0);
    // То же самое, если все отрицательные
    const allNegative = crossProducts.every((cp) => cp < 0);

    return allPositive || allNegative;
  }
}
