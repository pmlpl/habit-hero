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
exports.ShopController = void 0;
const common_1 = require("@nestjs/common");
const jwt_strategy_1 = require("../auth/jwt.strategy");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
const HEALTH_POTIONS = {
    small: { healAmount: 20, price: 50, name: '小型血瓶' },
    medium: { healAmount: 50, price: 100, name: '中型血瓶' },
    large: { healAmount: 100, price: 180, name: '大型血瓶' },
};
let ShopController = class ShopController {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async getShopItems() {
        const items = [
            {
                id: 'health-potion-small',
                name: '小型血瓶',
                type: 'consumable',
                price: 50,
                description: '恢复20点生命值',
                effect: 'heal:20',
            },
            {
                id: 'health-potion-medium',
                name: '中型血瓶',
                type: 'consumable',
                price: 100,
                description: '恢复50点生命值',
                effect: 'heal:50',
            },
            {
                id: 'health-potion-large',
                name: '大型血瓶',
                type: 'consumable',
                price: 180,
                description: '恢复100点生命值',
                effect: 'heal:100',
            },
            {
                id: 'exp-boost',
                name: '经验药水',
                type: 'consumable',
                price: 200,
                description: '增加50%经验获取，持续1小时',
                effect: 'exp_boost:50',
            },
            {
                id: 'coin-boost',
                name: '金币加成',
                type: 'consumable',
                price: 150,
                description: '增加50%金币获取，持续1小时',
                effect: 'coin_boost:50',
            },
        ];
        return {
            data: items,
            message: '获取商店物品成功',
        };
    }
    async buyHealthPotion(req, type) {
        const user = await this.userRepo.findOne({ where: { id: req.user.userId } });
        if (!user) {
            throw new common_1.BadRequestException('用户不存在');
        }
        const potion = HEALTH_POTIONS[type];
        if (!potion) {
            throw new common_1.BadRequestException('无效的血瓶类型');
        }
        if (user.coins < potion.price) {
            throw new common_1.BadRequestException('金币不足');
        }
        if (user.hp >= user.maxHp) {
            throw new common_1.BadRequestException('生命值已满');
        }
        user.coins -= potion.price;
        const oldHp = user.hp;
        user.hp = Math.min(user.maxHp, user.hp + potion.healAmount);
        const actualHeal = user.hp - oldHp;
        await this.userRepo.save(user);
        return {
            data: {
                healAmount: actualHeal,
                remainingCoins: user.coins,
                currentHp: user.hp,
                maxHp: user.maxHp,
            },
            message: `使用${potion.name}，恢复${actualHeal}点生命值`,
        };
    }
};
exports.ShopController = ShopController;
__decorate([
    (0, common_1.Get)('items'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ShopController.prototype, "getShopItems", null);
__decorate([
    (0, common_1.Post)('health-potion'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ShopController.prototype, "buyHealthPotion", null);
exports.ShopController = ShopController = __decorate([
    (0, common_1.Controller)('shop'),
    (0, common_1.UseGuards)(jwt_strategy_1.JwtAuthGuard),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ShopController);
//# sourceMappingURL=shop.controller.js.map