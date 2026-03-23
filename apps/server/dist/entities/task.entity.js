"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = exports.TaskCategory = exports.TaskDifficulty = exports.TaskStatus = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("./user.entity");
const boss_entity_1 = require("./boss.entity");
var TaskStatus;
(function (TaskStatus) {
    TaskStatus["PENDING"] = "pending";
    TaskStatus["IN_PROGRESS"] = "in_progress";
    TaskStatus["COMPLETED"] = "completed";
    TaskStatus["GIVE_UP"] = "give_up";
})(TaskStatus || (exports.TaskStatus = TaskStatus = {}));
var TaskDifficulty;
(function (TaskDifficulty) {
    TaskDifficulty[TaskDifficulty["EASY"] = 1] = "EASY";
    TaskDifficulty[TaskDifficulty["NORMAL"] = 2] = "NORMAL";
    TaskDifficulty[TaskDifficulty["HARD"] = 3] = "HARD";
    TaskDifficulty[TaskDifficulty["EXPERT"] = 4] = "EXPERT";
    TaskDifficulty[TaskDifficulty["LEGENDARY"] = 5] = "LEGENDARY";
})(TaskDifficulty || (exports.TaskDifficulty = TaskDifficulty = {}));
var TaskCategory;
(function (TaskCategory) {
    TaskCategory["MAIN"] = "main";
    TaskCategory["DAILY"] = "daily";
    TaskCategory["WEEKLY"] = "weekly";
    TaskCategory["SIDE"] = "side";
})(TaskCategory || (exports.TaskCategory = TaskCategory = {}));
let Task = class Task {
};
exports.Task = Task;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Task.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Task.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Task.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TaskDifficulty, default: TaskDifficulty.NORMAL }),
    __metadata("design:type", Number)
], Task.prototype, "difficulty", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TaskCategory, default: TaskCategory.MAIN }),
    __metadata("design:type", String)
], Task.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TaskStatus, default: TaskStatus.PENDING }),
    __metadata("design:type", String)
], Task.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Task.prototype, "damage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Task.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Task.prototype, "completedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, user => user.tasks),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], Task.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Task.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => boss_entity_1.Boss, boss => boss.tasks, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'boss_id' }),
    __metadata("design:type", boss_entity_1.Boss)
], Task.prototype, "boss", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'boss_id', nullable: true }),
    __metadata("design:type", Number)
], Task.prototype, "bossId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Task.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Task.prototype, "updatedAt", void 0);
exports.Task = Task = __decorate([
    (0, typeorm_1.Entity)('tasks')
], Task);
//# sourceMappingURL=task.entity.js.map