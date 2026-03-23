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
exports.EquipmentController = void 0;
const common_1 = require("@nestjs/common");
const jwt_strategy_1 = require("../auth/jwt.strategy");
const equipment_service_1 = require("./equipment.service");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
const equipment_entity_1 = require("../entities/equipment.entity");
let EquipmentController = class EquipmentController {
    constructor(equipmentService, userRepo, eqRepo) {
        this.equipmentService = equipmentService;
        this.userRepo = userRepo;
        this.eqRepo = eqRepo;
    }
    async getUserEquipments(req) {
        const equipments = await this.equipmentService.getUserEquipments(req.user.userId);
        return {
            data: equipments,
            message: '获取装备列表成功',
        };
    }
    async equipEquipment(req, equipmentId) {
        await this.equipmentService.equipEquipment(req.user.userId, Number(equipmentId));
        return {
            message: '装备成功',
        };
    }
    async unequipEquipment(equipmentId) {
        await this.equipmentService.unequipEquipment(Number(equipmentId));
        return {
            message: '卸下装备成功',
        };
    }
    async buyEquipment(req, body) {
        const user = await this.userRepo.findOne({ where: { id: req.user.userId } });
        if (!user) {
            throw new common_1.BadRequestException('用户不存在');
        }
        if (user.coins < body.price) {
            throw new common_1.BadRequestException('金币不足');
        }
        if (user.level < body.requiredLevel) {
            throw new common_1.BadRequestException(`需要达到${body.requiredLevel}级才能购买`);
        }
        user.coins -= body.price;
        await this.userRepo.save(user);
        const equipment = this.eqRepo.create({
            userId: req.user.userId,
            name: body.name,
            type: body.type,
            rarity: body.rarity,
            attackBonus: body.attackBonus || 0,
            defenseBonus: body.defenseBonus || 0,
            hpBonus: body.hpBonus || 0,
            critRateBonus: body.critRateBonus || 0,
            requiredLevel: body.requiredLevel,
            isEquipped: false,
            iconUrl: `/assets/equipments/${body.type}_${body.rarity}.png`,
        });
        const savedEquipment = await this.eqRepo.save(equipment);
        return {
            data: savedEquipment,
            message: '购买成功',
        };
    }
    async sellEquipment(req, equipmentId) {
        const equipment = await this.eqRepo.findOne({
            where: { id: Number(equipmentId), userId: req.user.userId },
        });
        if (!equipment) {
            throw new common_1.BadRequestException('装备不存在');
        }
        const sellPrice = Math.floor(this.calculateEquipmentValue(equipment) * 0.3);
        const user = await this.userRepo.findOne({ where: { id: req.user.userId } });
        if (user) {
            user.coins += sellPrice;
            await this.userRepo.save(user);
        }
        await this.eqRepo.remove(equipment);
        return {
            data: { sellPrice },
            message: `出售成功，获得${sellPrice}金币`,
        };
    }
    calculateEquipmentValue(equipment) {
        const rarityMultiplier = {
            [equipment_entity_1.EquipmentRarity.COMMON]: 1,
            [equipment_entity_1.EquipmentRarity.RARE]: 2,
            [equipment_entity_1.EquipmentRarity.EPIC]: 5,
            [equipment_entity_1.EquipmentRarity.LEGENDARY]: 20,
        };
        const baseValue = (equipment.attackBonus + equipment.defenseBonus + equipment.hpBonus / 2) * 10;
        return Math.floor(baseValue * rarityMultiplier[equipment.rarity]);
    }
};
exports.EquipmentController = EquipmentController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "getUserEquipments", null);
__decorate([
    (0, common_1.Post)(':id/equip'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "equipEquipment", null);
__decorate([
    (0, common_1.Post)(':id/unequip'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "unequipEquipment", null);
__decorate([
    (0, common_1.Post)('buy'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "buyEquipment", null);
__decorate([
    (0, common_1.Post)(':id/sell'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EquipmentController.prototype, "sellEquipment", null);
exports.EquipmentController = EquipmentController = __decorate([
    (0, common_1.Controller)('equipments'),
    (0, common_1.UseGuards)(jwt_strategy_1.JwtAuthGuard),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(equipment_entity_1.Equipment)),
    __metadata("design:paramtypes", [equipment_service_1.EquipmentService,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EquipmentController);
//# sourceMappingURL=equipment.controller.js.map