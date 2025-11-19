import { Pyramid } from '../entities/Pyramid.js';
export declare class PyramidService {
    calculateVolume(pyramid: Pyramid): number;
    calculateSurfaceArea(pyramid: Pyramid): number;
    /**
     * Площадь основания (четырёхугольник):
     * используется формула через две диагонали:
     * S = (d1 * d2) / 2  — подходит для выпуклого четырехугольника,
     * если он разбивается на 2 треугольника общей диагональю.
     */
    private calculateBaseArea;
    /**
     * Площадь боковой поверхности:
     * состоит из 4 треугольников.
     *
     * Для каждого треугольника используется формула Герона:
     *  s = (a + b + c)/2
     *  S = √(s (s-a) (s-b) (s-c))
     *
     * где:
     *  a — основание (сторона основания)
     *  b, c — ребра от вершины до точек основания
     */
    private calculateLateralArea;
    /**
     * Высота пирамиды:
     * так как основание лежит в одной плоскости z = const,
     * высота = |z_apex – z_основания|
     */
    private calculateHeight;
    /**
     * Расчёт отношения объёмов при сечении плоскостью z = const.
     *
     * Для пирамиды работает формула подобия:
     *  (V_lower / V_total) = (h1 / h)^3
     *
     * где:
     *  h1 — высота до сечения
     *  h  — полная высота
     */
    calculateVolumeRatio(pyramid: Pyramid, planeZ: number): {
        upper: number;
        lower: number;
    };
    /**
     * Проверяет, лежит ли основание на плоскости Z=0.
     *
     * Проверка:
     * 1) у всех точек одинаковый z
     * 2) этот z ≈ 0 (проверка через эпсилон)
     */
    isBaseOnCoordinatePlane(pyramid: Pyramid): boolean;
}
//# sourceMappingURL=PyramidService.d.ts.map