import { ValidationException } from '../exceptions/CustomExceptions.js';
// проверяет, что строка — это число
const NUMBER_REGEX = /^-?\d+(\.\d+)?$/;
export class PyramidValidator {
    validateInputData(data) {
        if (data.length !== 15) {
            throw new ValidationException(`Expected 15 coordinates for pyramid, got ${data.length}`);
        }
        // проверка на длину и на число
        for (const value of data) {
            if (!NUMBER_REGEX.test(value.trim())) {
                throw new ValidationException(`Invalid number format: ${value}`);
            }
        }
    }
    // Проверяет геометрию: действительно ли точки могут быть пирамидой
    validatePyramid(apex, basePoints) {
        if (basePoints.length !== 4) {
            return false;
        }
        const baseZ = basePoints[0].z;
        const EPSILON = 1e-10;
        for (const point of basePoints) {
            if (Math.abs(point.z - baseZ) > EPSILON) {
                return false;
            }
        }
        if (Math.abs(apex.z - baseZ) < EPSILON) {
            return false;
        }
        return true;
    }
    // Проверяет: лежит ли основание пирамиды на одной из координатных плоскостей (XY, XZ, YZ)
    isBaseOnCoordinatePlane(basePoints) {
        const EPSILON = 1e-10;
        const allSameX = basePoints.every((p) => Math.abs(p.x - basePoints[0].x) < EPSILON);
        const allSameY = basePoints.every((p) => Math.abs(p.y - basePoints[0].y) < EPSILON);
        const allSameZ = basePoints.every((p) => Math.abs(p.z - basePoints[0].z) < EPSILON);
        if (allSameZ && basePoints[0].z === 0) {
            return true;
        }
        if (allSameX && basePoints[0].x === 0) {
            return true;
        }
        if (allSameY && basePoints[0].y === 0) {
            return true;
        }
        return false;
    }
}
//# sourceMappingURL=PyramidValidator.js.map