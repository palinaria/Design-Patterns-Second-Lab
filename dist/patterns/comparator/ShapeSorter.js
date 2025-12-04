// Вспомогательный класс для сортировки массива фигур.
export class ShapeSorter {
    static sort(shapes, comparator) {
        // Создаем копию массива, чтобы не изменять исходный
        return [...shapes].sort((a, b) => comparator.compare(a, b));
    }
}
//# sourceMappingURL=ShapeSorter.js.map