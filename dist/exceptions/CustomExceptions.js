export class InvalidDataException extends Error {
    constructor(message) {
        super(message); // Вызов конструктора родительского класса Error с сообщением
        this.name = 'InvalidDataException'; // Задаём имя ошибки
        Object.setPrototypeOf(this, InvalidDataException.prototype);
    }
}
export class ValidationException extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationException'; // задаю имя
        Object.setPrototypeOf(this, ValidationException.prototype);
    }
}
export class FileReadException extends Error {
    constructor(message) {
        super(message);
        this.name = 'FileReadException';
        Object.setPrototypeOf(this, FileReadException.prototype);
    }
}
export class ShapeCreationException extends Error {
    constructor(message) {
        super(message);
        this.name = 'ShapeCreationException';
        Object.setPrototypeOf(this, ShapeCreationException.prototype);
    }
}
//# sourceMappingURL=CustomExceptions.js.map