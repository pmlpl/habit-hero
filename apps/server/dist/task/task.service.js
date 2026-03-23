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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("../entities/task.entity");
const user_entity_1 = require("../entities/user.entity");
const boss_entity_1 = require("../entities/boss.entity");
const achievement_service_1 = require("../achievement/achievement.service");
let TaskService = class TaskService {
    constructor(taskRepo, userRepo, bossRepo, achievementService) {
        this.taskRepo = taskRepo;
        this.userRepo = userRepo;
        this.bossRepo = bossRepo;
        this.achievementService = achievementService;
    }
    async createTask(userId, title, description, difficulty = 2, category = task_entity_1.TaskCategory.MAIN, bossId) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new Error('用户不存在');
        let boss = null;
        let numericBossId;
        if (bossId) {
            numericBossId = Number(bossId);
            boss = await this.bossRepo.findOne({ where: { id: numericBossId } });
            if (!boss || boss.status !== 'alive') {
                throw new Error('Boss不存在或已被击败');
            }
        }
        const task = this.taskRepo.create({
            title,
            description,
            difficulty,
            category,
            status: task_entity_1.TaskStatus.PENDING,
            user,
            userId,
            boss,
            bossId: numericBossId,
        });
        const createdTask = await this.taskRepo.save(task);
        await this.achievementService.checkAchievements(userId, 'task_count', 1);
        return createdTask;
    }
    async getUserTasks(userId, category) {
        const where = { userId };
        if (category) {
            where.category = category;
        }
        return this.taskRepo.find({
            where,
            order: { createdAt: 'DESC' },
        });
    }
    async getTasksByCategory(userId, category) {
        return this.taskRepo.find({
            where: { userId, category },
            order: { createdAt: 'DESC' },
        });
    }
    async updateTask(taskId, userId, updates) {
        const task = await this.taskRepo.findOne({ where: { id: taskId, userId } });
        if (!task)
            throw new Error('任务不存在');
        Object.assign(task, updates);
        return this.taskRepo.save(task);
    }
    async deleteTask(taskId, userId) {
        const task = await this.taskRepo.findOne({ where: { id: taskId, userId } });
        if (!task)
            throw new Error('任务不存在');
        await this.taskRepo.remove(task);
        return { message: '任务已删除' };
    }
};
exports.TaskService = TaskService;
exports.TaskService = TaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(boss_entity_1.Boss)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        achievement_service_1.AchievementService])
], TaskService);
//# sourceMappingURL=task.service.js.map