export class PyramidService {
    // V = (1/3) * S_основания * h
    calculateVolume(pyramid) {
        const baseArea = this.calculateBaseArea(pyramid); // площадь основания
        const height = this.calculateHeight(pyramid); // высота пирамиды
        return (1 / 3) * baseArea * height; // формула объёма
    }
    // Полная площадь = площадь основания + площадь боковых граней
    calculateSurfaceArea(pyramid) {
        const baseArea = this.calculateBaseArea(pyramid); // S основания
        const lateralArea = this.calculateLateralArea(pyramid); // S боковых граней
        return baseArea + lateralArea;
    }
    /**
     * Площадь основания (четырёхугольник):
     * используется формула через две диагонали:
     * S = (d1 * d2) / 2  — подходит для выпуклого четырехугольника,
     * если он разбивается на 2 треугольника общей диагональю.
     */
    calculateBaseArea(pyramid) {
        const basePoints = pyramid.getBasePoints();
        const p1 = basePoints[0];
        const p2 = basePoints[1];
        const p3 = basePoints[2];
        const p4 = basePoints[3];
        const diagonal1 = p1.distanceTo(p3); // первая диагональ
        const diagonal2 = p2.distanceTo(p4); // вторая диагональ
        return (diagonal1 * diagonal2) / 2;
    }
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
    calculateLateralArea(pyramid) {
        const apex = pyramid.getApex();
        const basePoints = pyramid.getBasePoints();
        let lateralArea = 0;
        for (let i = 0; i < basePoints.length; i += 1) {
            const p1 = basePoints[i];
            const p2 = basePoints[(i + 1) % basePoints.length]; // следующая точка
            const a = p1.distanceTo(p2); // сторона основания
            const b = apex.distanceTo(p1); // ребро апекс → p1
            const c = apex.distanceTo(p2); // ребро апекс → p2
            const s = (a + b + c) / 2; // полупериметр
            const triangleArea = Math.sqrt(s * (s - a) * (s - b) * (s - c)); // формула Герона
            lateralArea += triangleArea; // суммируем площадь треугольников
        }
        return lateralArea;
    }
    /**
     * Высота пирамиды:
     * так как основание лежит в одной плоскости z = const,
     * высота = |z_apex – z_основания|
     */
    calculateHeight(pyramid) {
        const apex = pyramid.getApex();
        const basePoints = pyramid.getBasePoints();
        const baseZ = basePoints[0].z;
        return Math.abs(apex.z - baseZ);
    }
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
    calculateVolumeRatio(pyramid, planeZ) {
        const apex = pyramid.getApex();
        const basePoints = pyramid.getBasePoints();
        const baseZ = basePoints[0].z;
        const apexZ = apex.z;
        // если сечение вне пирамиды — объём не делится
        if (planeZ <= Math.min(baseZ, apexZ) || planeZ >= Math.max(baseZ, apexZ)) {
            return { upper: 0, lower: 1 };
        }
        const totalHeight = Math.abs(apexZ - baseZ);
        const heightToPlane = Math.abs(planeZ - baseZ);
        const ratio = heightToPlane / totalHeight; // коэффициент подобия
        const lowerVolume = ratio ** 3; // объём нижней части
        const upperVolume = 1 - lowerVolume; // верхняя часть = остаток
        return { upper: upperVolume, lower: lowerVolume };
    }
    /**
     * Проверяет, лежит ли основание на плоскости Z=0.
     *
     * Проверка:
     * 1) у всех точек одинаковый z
     * 2) этот z ≈ 0 (проверка через эпсилон)
     */
    isBaseOnCoordinatePlane(pyramid) {
        const basePoints = pyramid.getBasePoints();
        const EPSILON = 1e-10;
        const z = basePoints[0].z;
        const allSameZ = basePoints.every((p) => Math.abs(p.z - z) < EPSILON);
        if (allSameZ && Math.abs(z) < EPSILON) {
            return true;
        }
        return false;
    }
}
//# sourceMappingURL=PyramidService.js.map