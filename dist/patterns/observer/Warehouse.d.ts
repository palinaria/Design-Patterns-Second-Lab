import { IObserver } from './IObserver.js';
import { Shape } from '../../entities/Shape.js';
export interface ShapeMetrics {
    shapeId: string;
    shapeName: string;
    area: number;
    perimeter: number;
    volume: number;
    lastUpdated: Date;
}
export declare class Warehouse implements IObserver {
    private static instance;
    private metrics;
    private calculator;
    private constructor();
    static getInstance(): Warehouse;
    update(subject: Shape): void;
    getMetrics(id: string): ShapeMetrics | undefined;
    getAllMetrics(): ShapeMetrics[];
    clear(): void;
}
//# sourceMappingURL=Warehouse.d.ts.map