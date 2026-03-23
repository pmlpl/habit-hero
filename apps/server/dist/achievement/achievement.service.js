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
exports.AchievementService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const achievement_entity_1 = require("../entities/achievement.entity");
const achievement_entity_2 = require("../entities/achievement.entity");
const user_entity_1 = require("../entities/user.entity");
let AchievementService = class AchievementService {
    constructor(achRepo, userAchRepo, userRepo) {
        this.achRepo = achRepo;
        this.userAchRepo = userAchRepo;
        this.userRepo = userRepo;
    }
    async initializeAchievements() {
        const count = await this.achRepo.count();
        if (count > 0)
            return;
        const achievements = [
            {
                name: '初次胜利',
                description: '完成第一个任务',
                type: achievement_entity_1.AchievementType.TASK_COUNT,
                requirement: 1,
                rewardExp: 50,
                rewardCoins: 20,
            },
            {
                name: '任务达人',
                description: '累计完成10个任务',
                type: achievement_entity_1.AchievementType.TASK_COUNT,
                requirement: 10,
                rewardExp: 200,
                rewardCoins: 100,
            },
            {
                name: 'Boss猎人',
                description: '击败首个Boss',
                type: achievement_entity_1.AchievementType.BOSS_DEFEAT,
                requirement: 1,
                rewardExp: 100,
            },
            {
                name: '坚持不懈',
                description: '连续打卡7天',
                type: achievement_entity_1.AchievementType.STREAK_DAYS,
                requirement: 7,
                rewardExp: 300,
                rewardCoins: 150,
            },
            {
                name: '初出茅庐',
                description: '角色达到5级',
                type: achievement_entity_1.AchievementType.LEVEL_REACH,
                requirement: 5,
                rewardExp: 500,
            },
        ];
        await this.achRepo.save(achievements);
    }
    async checkAchievements(userId, type, increment = 1) {
        const achievements = await this.achRepo.find({ where: { type } });
        for (const achievement of achievements) {
            let userAch = await this.userAchRepo.findOne({
                where: { userId, achievementId: achievement.id },
            });
            if (!userAch) {
                userAch = this.userAchRepo.create({
                    userId,
                    achievementId: achievement.id,
                    progress: 0,
                });
            }
            if (userAch.isCompleted)
                continue;
            if (type === achievement_entity_1.AchievementType.LEVEL_REACH ||
                type === achievement_entity_1.AchievementType.STREAK_DAYS) {
                userAch.progress = increment;
            }
            else {
                userAch.progress += increment;
            }
            if (userAch.progress >= achievement.requirement) {
                userAch.isCompleted = true;
                userAch.completedAt = new Date();
                await this.grantRewards(userId, achievement);
                console.log(`成就达成: ${achievement.name}`);
            }
            await this.userAchRepo.save(userAch);
        }
    }
    async grantRewards(userId, achievement) {
        if (achievement.rewardExp > 0) {
            await this.userRepo.increment({ id: userId }, 'exp', achievement.rewardExp);
        }
        if (achievement.rewardCoins > 0) {
            await this.userRepo.increment({ id: userId }, 'coins', achievement.rewardCoins);
        }
    }
    async getUserAchievements(userId) {
        return this.userAchRepo.find({
            where: { userId },
            relations: ['achievement'],
        });
    }
    async getAllAchievements() {
        return this.achRepo.find();
    }
};
exports.AchievementService = AchievementService;
exports.AchievementService = AchievementService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(achievement_entity_1.Achievement)),
    __param(1, (0, typeorm_1.InjectRepository)(achievement_entity_2.UserAchievement)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AchievementService);
//# sourceMappingURL=achievement.service.js.map