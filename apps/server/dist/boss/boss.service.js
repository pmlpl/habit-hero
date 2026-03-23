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
exports.BossService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const boss_entity_1 = require("../entities/boss.entity");
const user_entity_1 = require("../entities/user.entity");
const hero_entity_1 = require("../entities/hero.entity");
const task_entity_1 = require("../entities/task.entity");
const equipment_service_1 = require("../equipment/equipment.service");
let BossService = class BossService {
    constructor(bossRepo, userRepo, taskRepo, heroRepo, equipmentService) {
        this.bossRepo = bossRepo;
        this.userRepo = userRepo;
        this.taskRepo = taskRepo;
        this.heroRepo = heroRepo;
        this.equipmentService = equipmentService;
    }
    async getCurrentBoss(userId) {
        return this.bossRepo.findOne({ where: { status: boss_entity_1.BossStatus.ALIVE, userId } });
    }
    async getBossHistory(userId, limit = 10) {
        return this.bossRepo.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }
    async abandonBoss(bossId, userId) {
        const boss = await this.bossRepo.findOne({
            where: { id: bossId, userId, status: boss_entity_1.BossStatus.ALIVE },
        });
        if (!boss) {
            throw new Error('Boss不存在或已被击败');
        }
        boss.status = boss_entity_1.BossStatus.ESCAPED;
        await this.bossRepo.save(boss);
        return { message: '已放弃挑战' };
    }
    async generateDailyBoss(userId) {
        const bossNames = ['拖延巨兽', '懒癌魔王', '焦虑幽灵', '分心术士', '放弃恶魔'];
        const randomName = bossNames[Math.floor(Math.random() * bossNames.length)];
        const difficulty = Math.floor(Math.random() * 3) + 1;
        const baseHp = 100 * difficulty;
        const hp = Math.floor(baseHp * (0.8 + Math.random() * 0.4));
        const boss = this.bossRepo.create({
            name: randomName,
            type: boss_entity_1.BossType.DAILY,
            totalHp: hp,
            currentHp: hp,
            difficulty,
            userId,
            deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
            rewardExp: 50 * difficulty,
            rewardCoins: 20 * difficulty,
        });
        return this.bossRepo.save(boss);
    }
    async attackBoss(bossId, taskId) {
        const boss = await this.bossRepo.findOne({ where: { id: bossId } });
        const task = await this.taskRepo.findOne({ where: { id: taskId } });
        if (!boss || boss.status !== boss_entity_1.BossStatus.ALIVE) {
            throw new Error('Boss不存在或已被击败');
        }
        const user = await this.userRepo.findOne({ where: { id: task.userId } });
        const hero = await this.heroRepo.findOne({ where: { userId: user.id } });
        const equipmentBonus = await this.equipmentService.calculateEquipmentBonus(user.id);
        let baseDamage = task.difficulty * 10 + hero.attack + equipmentBonus.attack;
        const isCritical = Math.random() < (hero.critRate + equipmentBonus.critRate) / 100;
        const damage = isCritical ? baseDamage * 2 : baseDamage;
        const finalDamage = Math.floor(damage + Math.random() * 20);
        boss.currentHp = Math.max(0, boss.currentHp - finalDamage);
        task.status = task_entity_1.TaskStatus.COMPLETED;
        task.completedAt = new Date();
        task.damage = damage;
        await this.taskRepo.save(task);
        const result = {
            damage: finalDamage,
            isCritical,
            remainingHp: boss.currentHp,
        };
        if (boss.currentHp <= 0) {
            boss.status = boss_entity_1.BossStatus.DEFEATED;
            boss.defeatedAt = new Date();
            result.defeated = true;
            result.rewards = {
                exp: boss.rewardExp,
                coins: boss.rewardCoins,
            };
            await this.userRepo.increment({ id: boss.userId }, 'exp', boss.rewardExp);
            await this.userRepo.increment({ id: boss.userId }, 'coins', boss.rewardCoins);
            await this.userRepo.increment({ id: boss.userId }, 'totalTasksCompleted', 1);
            const droppedEquipment = await this.equipmentService.dropEquipment(boss.userId, boss.difficulty);
            if (droppedEquipment) {
                result.droppedEquipment = droppedEquipment;
            }
        }
        await this.bossRepo.save(boss);
        return result;
    }
};
exports.BossService = BossService;
exports.BossService = BossService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(boss_entity_1.Boss)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(3, (0, typeorm_1.InjectRepository)(hero_entity_1.Hero)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        equipment_service_1.EquipmentService])
], BossService);
//# sourceMappingURL=boss.service.js.map