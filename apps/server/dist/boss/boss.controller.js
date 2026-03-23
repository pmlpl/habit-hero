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
exports.BossController = void 0;
const common_1 = require("@nestjs/common");
const jwt_strategy_1 = require("../auth/jwt.strategy");
const boss_service_1 = require("./boss.service");
let BossController = class BossController {
    constructor(bossService) {
        this.bossService = bossService;
    }
    async getCurrentBoss(req) {
        const boss = await this.bossService.getCurrentBoss(req.user.userId);
        return {
            data: boss,
            message: boss ? '获取当前Boss成功' : '暂无活跃Boss',
        };
    }
    async generateBoss(req) {
        const boss = await this.bossService.generateDailyBoss(req.user.userId);
        return {
            data: boss,
            message: '生成新Boss成功',
        };
    }
    async attackBoss(req, bossId, taskId) {
        const result = await this.bossService.attackBoss(Number(bossId), Number(taskId));
        return {
            data: result,
            message: result.defeated ? '击败Boss成功' : '攻击Boss成功',
        };
    }
    async getBossHistory(req) {
        const history = await this.bossService.getBossHistory(req.user.userId);
        return {
            data: history,
            message: '获取Boss历史记录成功',
        };
    }
    async abandonBoss(req, bossId) {
        const result = await this.bossService.abandonBoss(Number(bossId), req.user.userId);
        return {
            message: result.message,
        };
    }
};
exports.BossController = BossController;
__decorate([
    (0, common_1.Get)('current'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BossController.prototype, "getCurrentBoss", null);
__decorate([
    (0, common_1.Post)('generate'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BossController.prototype, "generateBoss", null);
__decorate([
    (0, common_1.Post)(':id/attack'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)('taskId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], BossController.prototype, "attackBoss", null);
__decorate([
    (0, common_1.Get)('history'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BossController.prototype, "getBossHistory", null);
__decorate([
    (0, common_1.Post)(':id/abandon'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], BossController.prototype, "abandonBoss", null);
exports.BossController = BossController = __decorate([
    (0, common_1.Controller)('bosses'),
    (0, common_1.UseGuards)(jwt_strategy_1.JwtAuthGuard),
    __metadata("design:paramtypes", [boss_service_1.BossService])
], BossController);
//# sourceMappingURL=boss.controller.js.map