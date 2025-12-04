import { Shape } from '../entities/Shape.js';
import { Rectangle } from '../entities/Rectangle.js';
import { Pyramid } from '../entities/Pyramid.js';
import { RectangleService } from './RectangleService.js';
import { PyramidService } from './PyramidService.js';
import { logger } from '../utils/logger.js';

// Универсальный калькулятор для вычисления метрик (площадь, периметр, объем).Использует Warehouse

export class ShapeCalculator {
  private rectangleService: RectangleService = new RectangleService();
  private pyramidService: PyramidService = new PyramidService();

  public calculateArea(shape: Shape): number {
    if (shape instanceof Rectangle) {
      return this.rectangleService.calculateArea(shape);
    }
    if (shape instanceof Pyramid) {
      return this.pyramidService.calculateSurfaceArea(shape);
    }
    logger.warn(`ShapeCalculator: Неизвестный тип фигуры для расчета площади: ${shape.name}`);
    return 0;
  }

  public calculatePerimeter(shape: Shape): number {
    if (shape instanceof Rectangle) {
      return this.rectangleService.calculatePerimeter(shape);
    }
    return 0;
  }


  public calculateVolume(shape: Shape): number {
    if (shape instanceof Pyramid) {
      return this.pyramidService.calculateVolume(shape);
    }
    // Для плоских фигур (Rectangle) объем равен 0
    return 0;
  }
}
