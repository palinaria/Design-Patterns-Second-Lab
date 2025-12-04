// Компаратор для сортировки фигур по Y-координате первой точки.
export class FirstPointYComparator {
    compare(a, b) {
        if (!('getPoints' in a) || !('getPoints' in b)) {
            // Фигуры без точек всегда считаем равными для сортировки
            return 0;
        }
        const pointsA = a.getPoints();
        const pointsB = b.getPoints();
        if (pointsA.length === 0 || pointsB.length === 0) {
            return 0;
        }
        return pointsA[0].y - pointsB[0].y;
    }
}
//# sourceMappingURL=FirstPointYComparator.js.map