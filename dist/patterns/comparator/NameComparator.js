// Компаратор для сортировки фигур по их имени.
export class NameComparator {
    compare(a, b) {
        if (a.name < b.name) {
            return -1;
        }
        if (a.name > b.name) {
            return 1;
        }
        return 0;
    }
}
//# sourceMappingURL=NameComparator.js.map