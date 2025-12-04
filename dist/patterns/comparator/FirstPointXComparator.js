// Компаратор для сортировки фигур по X-координате первой точки.
export class FirstPointXComparator {
    compare(a, b) {
        if (!('getPoints' in a) || !('getPoints' in b)) {
            // Проверяем, реализуют ли фигуры метод getPoints (т.е. поддерживают интерфейс IShapeWithPoints).
            return 0;
        }
        const pointsA = a.getPoints();
        const pointsB = b.getPoints();
        if (pointsA.length === 0 || pointsB.length === 0) {
            return 0; // Если у фигур нет точек, возвращаем 0.
        }
        return pointsA[0].x - pointsB[0].x; // Берём X-координату первой точки каждой фигуры и возвращаем разницу.
    }
}
// Сортировка объектов по координатам X первой точки — часть требования сортировки через Comparator.
//# sourceMappingURL=FirstPointXComparator.js.map