import { ValidationException } from '../exceptions/CustomExceptions.js';
// Регулярка: проверяет, что строка — это число (целое или дробное)
const NUMBER_REGEX = /^-?\d+(\.\d+)?$/;
export class PyramidValidator {
    // Проверка корректности входных данных (формат и количество)
    validateInputData(data) {
        // Пирамида = 5 точек = 15 чисел (x,y,z * 5)
        if (data.length !== 15) {
            throw new ValidationException(`Expected 15 coordinates for pyramid, got ${data.length}`);
        }
        // Проверяем, что каждая строка — корректное число
        for (const value of data) {
            if (!NUMBER_REGEX.test(value.trim())) {
                throw new ValidationException(`Invalid number format: ${value}`);
            }
        }
    }
    // Проверка геометрии: могут ли данные точки образовать пирамиду
    validatePyramid(apex, basePoints) {
        // Основание обязательно должно состоять из 4 точек
        if (basePoints.length !== 4) {
            return false;
        }
        // Проверяем, что все 4 точки основания лежат в одной плоскости Z
        const baseZ = basePoints[0].z;
        const EPSILON = 1e-10;
        // Если у какой-то точки Z отличается → не плоскость
        for (const point of basePoints) {
            if (Math.abs(point.z - baseZ) > EPSILON) {
                return false;
            }
        }
        // Вершина НЕ должна лежать в той же плоскости, что и основание
        if (Math.abs(apex.z - baseZ) < EPSILON) {
            return false;
        }
        // Если все проверки прошли → фигура подходит под пирамиду
        return true;
    }
    // Проверяет, лежит ли основание точно на одной из координатных плоскостей
    isBaseOnCoordinatePlane(basePoints) {
        const EPSILON = 1e-10;
        // Проверяем, одинаковы ли координаты X, Y или Z у всех точек основания
        const allSameX = basePoints.every((p) => Math.abs(p.x - basePoints[0].x) < EPSILON);
        const allSameY = basePoints.every((p) => Math.abs(p.y - basePoints[0].y) < EPSILON);
        const allSameZ = basePoints.every((p) => Math.abs(p.z - basePoints[0].z) < EPSILON);
        // Если все Z равны нулю → основание на плоскости XY
        if (allSameZ && basePoints[0].z === 0) {
            return true;
        }
        // Если все X равны нулю → основание на плоскости YZ
        if (allSameX && basePoints[0].x === 0) {
            return true;
        }
        // Если все Y равны нулю → основание на плоскости XZ
        if (allSameY && basePoints[0].y === 0) {
            return true;
        }
        // Иначе основание не лежит ровно на координатных плоскостях
        return false;
    }
}
//# sourceMappingURL=PyramidValidator.js.map