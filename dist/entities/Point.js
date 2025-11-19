export class Point {
    x;
    y;
    z;
    constructor(x, y, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
    distanceTo(other) {
        const dx = this.x - other.x;
        const dy = this.y - other.y;
        const dz = this.z - other.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }
    equals(other) {
        const EPSILON = 1e-10;
        return Math.abs(this.x - other.x) < EPSILON
            && Math.abs(this.y - other.y) < EPSILON
            && Math.abs(this.z - other.z) < EPSILON;
    }
}
// Если точка сдвинута меньше чем на микроскопическую погрешность,
// то это всё равно считается та же точка.
//# sourceMappingURL=Point.js.map