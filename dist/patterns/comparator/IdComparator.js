// Компаратор для сортировки фигур по их уникальному ID.
export class IdComparator {
    compare(a, b) {
        if (a.id < b.id) { // a будет идти перед b при сортировке.
            return -1;
        }
        if (a.id > b.id) {
            return 1;
        }
        return 0;
    }
}
//# sourceMappingURL=IdComparator.js.map