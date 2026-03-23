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
exports.AchievementController = void 0;
const common_1 = require("@nestjs/common");
const jwt_strategy_1 = require("../auth/jwt.strategy");
const achievement_service_1 = require("./achievement.service");
let AchievementController = class AchievementController {
    constructor(achievementService) {
        this.achievementService = achievementService;
    }
    async onModuleInit() {
        await this.achievementService.initializeAchievements();
    }
    async getUserAchievements(req) {
        const achievements = await this.achievementService.getUserAchievements(req.user.userId);
        return {
            data: achievements,
            message: '获取成就列表成功',
        };
    }
    async getAllAchievements() {
        const achievements = await this.achievementService.getAllAchievements();
        return {
            data: achievements,
            message: '获取成就定义成功',
        };
    }
};
exports.AchievementController = AchievementController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AchievementController.prototype, "getUserAchievements", null);
__decorate([
    (0, common_1.Get)('definitions'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AchievementController.prototype, "getAllAchievements", null);
exports.AchievementController = AchievementController = __decorate([
    (0, common_1.Controller)('achievements'),
    (0, common_1.UseGuards)(jwt_strategy_1.JwtAuthGuard),
    __metadata("design:paramtypes", [achievement_service_1.AchievementService])
], AchievementController);
//# sourceMappingURL=achievement.controller.js.map