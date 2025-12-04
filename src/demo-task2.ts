import { Point } from './entities/Point.js';
import { Rectangle } from './entities/Rectangle.js';
import { Pyramid } from './entities/Pyramid.js';
import { ShapeRepository } from './patterns/repository/ShapeRepository.js';
import { Warehouse } from './patterns/observer/Warehouse.js';
import { ByIdSpecification } from './patterns/specification/ByIdSpecification.js';

import { ByFirstQuadrantSpecification } from './patterns/specification/ByFirstQuadrantSpecification.js';
import { ByAreaRangeSpecification } from './patterns/specification/ByAreaRangeSpecification.js';

import { IdComparator } from './patterns/comparator/IdComparator.js';
import { AreaComparator } from './patterns/comparator/AreaComparator.js';
import { logger } from './utils/logger.js';



// Получаем единственный экземпляр Warehouse (Singleton)
const warehouse = Warehouse.getInstance();
warehouse.clear();

// Создаем репозиторий для хранения фигур
const repository = new ShapeRepository();

// --- Создание фигур ---

// Прямоугольник в первом квадранте
const rect1 = new Rectangle(
    'rect-1', // Уникальный ID
    'Прямоугольник A', // Имя фигуры
    new Point(0, 0),
    new Point(4, 0),
    new Point(4, 3),
    new Point(0, 3)
);

// Прямоугольник в первом квадранте, с другой площадью
const rect2 = new Rectangle(
    'rect-2',
    'Прямоугольник B',
    new Point(1, 1),
    new Point(6, 1),
    new Point(6, 4),
    new Point(1, 4)
); // Площадь: 15, Периметр: 16

// Прямоугольник, который пересекает разные квадранты
const rect3 = new Rectangle(
    'rect-3',
    'Прямоугольник C',
    new Point(-2, -1),
    new Point(2, -1),
    new Point(2, 2),
    new Point(-2, 2)
); // Площадь: 12, Периметр: 14 (не в первом квадранте)

// Пирамида в 3D пространстве
const pyr1 = new Pyramid(
    'pyr-1',
    'Пирамида A',
    new Point(1.5, 1.5, 4), // Вершина пирамиды
    new Point(0, 0, 0),     // Основание
    new Point(3, 0, 0),
    new Point(3, 3, 0),
    new Point(0, 3, 0)
); // Объем: 12

logger.info('=== START OF DEMO TASK II ===');

// --- REPOSITORY PATTERN ---
// 1. Добавление фигур в репозиторий
logger.info('\n1. REPOSITORY PATTERN - Adding shapes');
repository.add(rect1); // Добавляем фигуру 1
repository.add(rect2); // Добавляем фигуру 2
repository.add(rect3);
repository.add(pyr1);

// --- SINGLETON + OBSERVER PATTERN ---
// 2. Проверка метрик фигур через Warehouse
logger.info('\n2. SINGLETON + OBSERVER PATTERN - Checking Warehouse');
const metrics1 = warehouse.getMetrics('rect-1'); // Получаем метрики rect1
const metricsPyr = warehouse.getMetrics('pyr-1'); // Получаем метрики pyr1
logger.info(`   Metrics rect-1: Area = ${metrics1?.area.toFixed(2)}, Perimeter = ${metrics1?.perimeter.toFixed(2)}`);
logger.info(`   Metrics pyr-1: Volume = ${metricsPyr?.volume.toFixed(2)}`);

// --- OBSERVER PATTERN ---
// 3. Симуляция изменения фигуры и уведомление Warehouse
logger.info('\n3. OBSERVER PATTERN - Simulating parameter change');
rect1.notifyObservers(); // Уведомляем Observer о том, что фигура изменилась
const metrics1Updated = warehouse.getMetrics('rect-1'); // Получаем обновленные метрики
logger.info(`   Metrics rect-1 after "change": Area = ${metrics1Updated?.area.toFixed(2)} (updated at: ${metrics1Updated?.lastUpdated.toLocaleTimeString()})`);

// --- SPECIFICATION PATTERN ---
// 4. Поиск по ID
logger.info('\n4. SPECIFICATION PATTERN - Search by ID');
const specId = new ByIdSpecification('rect-2'); // Создаем спецификацию по ID
const foundId = repository.findBySpecification(specId); // Ищем фигуры, удовлетворяющие спецификации
logger.info(`   Found shapes with ID 'rect-2': ${foundId.length} (${foundId[0]?.name})`);

// 5. Поиск фигур в первом квадранте
logger.info('\n5. SPECIFICATION PATTERN - Search in the first quadrant');
const specQuadrant = new ByFirstQuadrantSpecification(); // Спецификация: фигуры в первом квадранте
const foundQuadrant = repository.findBySpecification(specQuadrant); // Поиск
logger.info(`   Found shapes in the first quadrant: ${foundQuadrant.length}`);
foundQuadrant.forEach(s => logger.info(`     - ${s.name}`));

// 6. Поиск фигур по диапазону площади (10-15)
logger.info('\n6. SPECIFICATION PATTERN - Search by area range (10-15)');
const specArea = new ByAreaRangeSpecification(10, 15); // Спецификация по площади
const foundArea = repository.findBySpecification(specArea); // Поиск
logger.info(`   Found shapes with area 10-15: ${foundArea.length}`);
foundArea.forEach(s => logger.info(`     - ${s.name}: area = ${warehouse.getMetrics(s.id)?.area.toFixed(2)}`));

// 7. Комбинирование спецификаций (первый квадрант AND диапазон площади)
logger.info('\n7. SPECIFICATION PATTERN - Combined (First quadrant AND area 10-15)');
const combinedSpec = specQuadrant.and(specArea); // Логическое "И"
const foundCombined = repository.findBySpecification(combinedSpec); // Поиск
logger.info(`   Found shapes: ${foundCombined.length}`);
foundCombined.forEach(s => logger.info(`     - ${s.name}`));

// --- COMPARATOR PATTERN ---
// 8. Сортировка по ID
logger.info('\n8. COMPARATOR PATTERN - Sorting by ID');
const sortedId = repository.sort(new IdComparator()); // Сортируем по ID
logger.info('   Sorted by ID:');
sortedId.forEach(s => logger.info(`     - ${s.id}: ${s.name}`));

// 9. Сортировка по площади
logger.info('\n9. COMPARATOR PATTERN - Sorting by area');
const sortedArea = repository.sort(new AreaComparator()); // Сортировка по площади
logger.info('   Sorted by area:');
sortedArea.forEach(s => logger.info(`     - ${s.name}: area = ${warehouse.getMetrics(s.id)?.area.toFixed(2)}`));

// --- REPOSITORY PATTERN ---
// 10. Удаление фигуры из репозитория
logger.info('\n10. REPOSITORY PATTERN - Removing shape');
logger.info(`   Shapes before removal: ${repository.findAll().length}`);
repository.remove('rect-3'); // Удаляем rect3
logger.info(`   Shapes after removal: ${repository.findAll().length}`);

logger.info('\n=== DEMO FINISHED ===');
