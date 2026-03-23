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
exports.SkillController = void 0;
const common_1 = require("@nestjs/common");
const jwt_strategy_1 = require("../auth/jwt.strategy");
const skill_service_1 = require("./skill.service");
let SkillController = class SkillController {
    constructor(skillService) {
        this.skillService = skillService;
    }
    async onModuleInit() {
        await this.skillService.initializeSkills();
    }
    async getAllSkills() {
        const skills = await this.skillService.getAllSkills();
        return {
            data: skills,
            message: '获取技能列表成功',
        };
    }
    async getUnlockedSkills(req) {
        const userSkills = await this.skillService.getUserUnlockedSkills(req.user.userId);
        return {
            data: userSkills,
            message: '获取已解锁技能成功',
        };
    }
    async unlockSkill(req, skillId) {
        await this.skillService.unlockSkill(req.user.userId, Number(skillId));
        return {
            message: '技能解锁成功',
        };
    }
};
exports.SkillController = SkillController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SkillController.prototype, "getAllSkills", null);
__decorate([
    (0, common_1.Get)('unlocked'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SkillController.prototype, "getUnlockedSkills", null);
__decorate([
    (0, common_1.Post)(':id/unlock'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], SkillController.prototype, "unlockSkill", null);
exports.SkillController = SkillController = __decorate([
    (0, common_1.Controller)('skills'),
    (0, common_1.UseGuards)(jwt_strategy_1.JwtAuthGuard),
    __metadata("design:paramtypes", [skill_service_1.SkillService])
], SkillController);
//# sourceMappingURL=skill.controller.js.map