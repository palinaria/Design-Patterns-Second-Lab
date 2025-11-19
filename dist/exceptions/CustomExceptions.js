export class InvalidDataException extends Error {
    constructor(message) {
        super(message);
        this.name = 'InvalidDataException';
        Object.setPrototypeOf(this, InvalidDataException.prototype);
    }
}
export class ValidationException extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationException';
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