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
var TaskSchedulerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskSchedulerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("../entities/task.entity");
const user_entity_1 = require("../entities/user.entity");
const boss_entity_1 = require("../entities/boss.entity");
const schedule_1 = require("@nestjs/schedule");
const DAILY_TASKS = [
    { title: '早起喝水', description: '起床后喝一杯温水，开启新的一天', difficulty: task_entity_1.TaskDifficulty.EASY },
    { title: '营养早餐', description: '吃一顿健康的早餐', difficulty: task_entity_1.TaskDifficulty.EASY },
    { title: '运动30分钟', description: '跑步、健身或做任何运动', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '阅读学习', description: '阅读30分钟或学习新技能', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '喝水2000ml', description: '保持充足的水分摄入', difficulty: task_entity_1.TaskDifficulty.EASY },
    { title: '冥想放松', description: '冥想或深呼吸10分钟', difficulty: task_entity_1.TaskDifficulty.EASY },
    { title: '整理房间', description: '保持居住环境整洁', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '记账', description: '记录今天的花费', difficulty: task_entity_1.TaskDifficulty.EASY },
    { title: '早睡早起', description: '在23点前上床睡觉', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '吃水果', description: '吃一份新鲜水果', difficulty: task_entity_1.TaskDifficulty.EASY },
];
const WEEKLY_TASKS = [
    { title: '整理本周花销', description: '回顾本周支出，制定下周预算', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '大扫除', description: '彻底清洁居住空间', difficulty: task_entity_1.TaskDifficulty.HARD },
    { title: '运动3次', description: '本周累计运动至少3次', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '读完一本书', description: '完成一本书的阅读', difficulty: task_entity_1.TaskDifficulty.HARD },
    { title: '联系家人朋友', description: '给父母或好友打个电话', difficulty: task_entity_1.TaskDifficulty.EASY },
    { title: '学习新技能', description: '学习一项新技能或知识点', difficulty: task_entity_1.TaskDifficulty.HARD },
    { title: '制定下周计划', description: '规划下周的目标和任务', difficulty: task_entity_1.TaskDifficulty.NORMAL },
    { title: '户外散步', description: '去公园或户外散步1小时', difficulty: task_entity_1.TaskDifficulty.EASY },
];
let TaskSchedulerService = TaskSchedulerService_1 = class TaskSchedulerService {
    constructor(taskRepo, userRepo, bossRepo) {
        this.taskRepo = taskRepo;
        this.userRepo = userRepo;
        this.bossRepo = bossRepo;
        this.logger = new common_1.Logger(TaskSchedulerService_1.name);
    }
    async generateDailyTasks() {
        this.logger.log('Generating daily tasks for all users...');
        const users = await this.userRepo.find();
        for (const user of users) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const existingDailyTasks = await this.taskRepo.find({
                where: {
                    userId: user.id,
                    category: task_entity_1.TaskCategory.DAILY,
                    createdAt: (0, typeorm_2.LessThan)(new Date(today.getTime() + 24 * 60 * 60 * 1000)),
                },
            });
            if (existingDailyTasks.some(t => {
                const taskDate = new Date(t.createdAt);
                taskDate.setHours(0, 0, 0, 0);
                return taskDate.getTime() === today.getTime();
            })) {
                continue;
            }
            const selectedTasks = this.shuffleArray(DAILY_TASKS).slice(0, 5);
            for (const taskTemplate of selectedTasks) {
                const task = this.taskRepo.create({
                    title: taskTemplate.title,
                    description: taskTemplate.description,
                    category: task_entity_1.TaskCategory.DAILY,
                    difficulty: taskTemplate.difficulty,
                    status: task_entity_1.TaskStatus.PENDING,
                    userId: user.id,
                    dueDate: new Date(today.getTime() + 24 * 60 * 60 * 1000),
                });
                await this.taskRepo.save(task);
            }
        }
        this.logger.log('Daily tasks generated successfully');
    }
    async generateWeeklyTasks() {
        this.logger.log('Generating weekly tasks for all users...');
        const users = await this.userRepo.find();
        const now = new Date();
        const endOfWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        for (const user of users) {
            const selectedTasks = this.shuffleArray(WEEKLY_TASKS).slice(0, 3);
            for (const taskTemplate of selectedTasks) {
                const task = this.taskRepo.create({
                    title: taskTemplate.title,
                    description: taskTemplate.description,
                    category: task_entity_1.TaskCategory.WEEKLY,
                    difficulty: taskTemplate.difficulty,
                    status: task_entity_1.TaskStatus.PENDING,
                    userId: user.id,
                    dueDate: endOfWeek,
                });
                await this.taskRepo.save(task);
            }
        }
        this.logger.log('Weekly tasks generated successfully');
    }
    async checkUncompletedTasksAndPunish() {
        this.logger.log('Checking uncompleted tasks and applying penalties...');
        const now = new Date();
        const overdueTasks = await this.taskRepo.find({
            where: {
                category: task_entity_1.TaskCategory.DAILY,
                status: task_entity_1.TaskStatus.PENDING,
                dueDate: (0, typeorm_2.LessThan)(now),
            },
        });
        for (const task of overdueTasks) {
            await this.applyPunishment(task);
        }
        this.logger.log('Punishments applied');
    }
    async applyPunishment(task) {
        const user = await this.userRepo.findOne({ where: { id: task.userId } });
        if (!user)
            return;
        const damageMap = {
            [task_entity_1.TaskDifficulty.EASY]: 15,
            [task_entity_1.TaskDifficulty.NORMAL]: 10,
            [task_entity_1.TaskDifficulty.HARD]: 5,
            [task_entity_1.TaskDifficulty.EXPERT]: 3,
            [task_entity_1.TaskDifficulty.LEGENDARY]: 1,
        };
        const damage = damageMap[task.difficulty] || 10;
        user.hp = Math.max(0, user.hp - damage);
        await this.userRepo.save(user);
        task.status = task_entity_1.TaskStatus.GIVE_UP;
        await this.taskRepo.save(task);
        this.logger.log(`User ${user.id} took ${damage} damage for not completing task ${task.id}`);
        if (user.hp <= 0) {
            await this.handlePlayerDeath(user);
        }
    }
    async handlePlayerDeath(user) {
        this.logger.log(`User ${user.id} has died. Resetting character...`);
        user.level = 1;
        user.exp = 0;
        user.coins = 0;
        user.hp = user.maxHp;
        user.streakDays = 0;
        await this.userRepo.save(user);
        const currentBoss = await this.bossRepo.findOne({
            where: { userId: user.id, status: boss_entity_1.BossStatus.ALIVE },
        });
        if (currentBoss) {
            currentBoss.status = boss_entity_1.BossStatus.ESCAPED;
            await this.bossRepo.save(currentBoss);
        }
        this.logger.log(`User ${user.id} character has been reset`);
    }
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    async generateDailyTasksForUser(userId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedTasks = this.shuffleArray(DAILY_TASKS).slice(0, 5);
        for (const taskTemplate of selectedTasks) {
            const task = this.taskRepo.create({
                title: taskTemplate.title,
                description: taskTemplate.description,
                category: task_entity_1.TaskCategory.DAILY,
                difficulty: taskTemplate.difficulty,
                status: task_entity_1.TaskStatus.PENDING,
                userId,
                dueDate: new Date(today.getTime() + 24 * 60 * 60 * 1000),
            });
            await this.taskRepo.save(task);
        }
    }
};
exports.TaskSchedulerService = TaskSchedulerService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_6AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TaskSchedulerService.prototype, "generateDailyTasks", null);
__decorate([
    (0, schedule_1.Cron)('0 6 * * 1'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TaskSchedulerService.prototype, "generateWeeklyTasks", null);
__decorate([
    (0, schedule_1.Cron)('0 23 * * *'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TaskSchedulerService.prototype, "checkUncompletedTasksAndPunish", null);
exports.TaskSchedulerService = TaskSchedulerService = TaskSchedulerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(boss_entity_1.Boss)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TaskSchedulerService);
//# sourceMappingURL=task-scheduler.service.js.map