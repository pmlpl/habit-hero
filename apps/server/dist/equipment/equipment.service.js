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
exports.EquipmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const equipment_entity_1 = require("../entities/equipment.entity");
const user_entity_1 = require("../entities/user.entity");
let EquipmentService = class EquipmentService {
    constructor(eqRepo, userRepo) {
        this.eqRepo = eqRepo;
        this.userRepo = userRepo;
    }
    async dropEquipment(userId, bossDifficulty) {
        const dropChance = 0.3 + bossDifficulty * 0.1;
        if (Math.random() > dropChance)
            return null;
        const rarityRoll = Math.random();
        let rarity;
        if (rarityRoll > 0.95)
            rarity = equipment_entity_1.EquipmentRarity.LEGENDARY;
        else if (rarityRoll > 0.8)
            rarity = equipment_entity_1.EquipmentRarity.EPIC;
        else if (rarityRoll > 0.5)
            rarity = equipment_entity_1.EquipmentRarity.RARE;
        else
            rarity = equipment_entity_1.EquipmentRarity.COMMON;
        const types = Object.values(equipment_entity_1.EquipmentType);
        const type = types[Math.floor(Math.random() * types.length)];
        const stats = this.generateStats(type, rarity, bossDifficulty);
        const equipment = this.eqRepo.create({
            userId,
            name: this.generateEquipmentName(type, rarity),
            type,
            rarity,
            ...stats,
            iconUrl: `/assets/equipments/${type}_${rarity}.png`,
            requiredLevel: bossDifficulty * 2,
        });
        return this.eqRepo.save(equipment);
    }
    generateStats(type, rarity, difficulty) {
        const multiplier = {
            [equipment_entity_1.EquipmentRarity.COMMON]: 1,
            [equipment_entity_1.EquipmentRarity.RARE]: 1.5,
            [equipment_entity_1.EquipmentRarity.EPIC]: 2.5,
            [equipment_entity_1.EquipmentRarity.LEGENDARY]: 4,
        }[rarity];
        const baseValue = difficulty * 5 * multiplier;
        switch (type) {
            case equipment_entity_1.EquipmentType.WEAPON:
                return {
                    attackBonus: Math.floor(baseValue),
                    critRateBonus: rarity === equipment_entity_1.EquipmentRarity.LEGENDARY ? 10 : 0,
                };
            case equipment_entity_1.EquipmentType.HELMET:
                return {
                    hpBonus: Math.floor(baseValue * 2),
                    defenseBonus: Math.floor(baseValue * 0.5),
                };
            case equipment_entity_1.EquipmentType.ARMOR:
                return { defenseBonus: Math.floor(baseValue) };
            case equipment_entity_1.EquipmentType.ACCESSORY:
                return {
                    critRateBonus: Math.floor(baseValue),
                    attackBonus: Math.floor(baseValue * 0.3),
                };
            default:
                return {};
        }
    }
    generateEquipmentName(type, rarity) {
        const prefixes = {
            common: ['普通', '简陋', '粗糙'],
            rare: ['精良', '优质', '罕见'],
            epic: ['稀有', '史诗', '传奇'],
            legendary: ['神话', '传说', '神器'],
        };
        const names = {
            weapon: ['之剑', '战斧', '长矛', '法杖', '弓'],
            helmet: ['头盔', '面罩', '战冠', '护目镜'],
            armor: ['铠甲', '护甲', '战袍', '盾甲'],
            boots: ['战靴', '长靴', '疾风靴'],
            accessory: ['戒指', '项链', '护符', '徽章'],
        };
        const prefixList = prefixes[rarity];
        const nameList = names[type];
        const prefix = prefixList[Math.floor(Math.random() * prefixList.length)];
        const name = nameList[Math.floor(Math.random() * nameList.length)];
        return `${prefix}${name}`;
    }
    async getUserEquipments(userId) {
        return this.eqRepo.find({ where: { userId } });
    }
    async equipEquipment(userId, equipmentId) {
        const equipment = await this.eqRepo.findOne({
            where: { id: equipmentId, userId },
        });
        if (!equipment) {
            throw new common_1.NotFoundException('装备不存在');
        }
        await this.eqRepo.update({ userId, type: equipment.type, isEquipped: true }, { isEquipped: false });
        equipment.isEquipped = true;
        await this.eqRepo.save(equipment);
        await this.recalculateUserStats(userId);
    }
    async unequipEquipment(equipmentId) {
        await this.eqRepo.update({ id: equipmentId }, { isEquipped: false });
    }
    async calculateEquipmentBonus(userId) {
        const equipped = await this.eqRepo.find({
            where: { userId, isEquipped: true },
        });
        const totalAttack = equipped.reduce((sum, eq) => sum + (eq.attackBonus || 0), 0);
        const totalDefense = equipped.reduce((sum, eq) => sum + (eq.defenseBonus || 0), 0);
        const totalCrit = equipped.reduce((sum, eq) => sum + (eq.critRateBonus || 0), 0);
        return { attack: totalAttack, defense: totalDefense, critRate: totalCrit };
    }
    async recalculateUserStats(userId) {
        const bonus = await this.calculateEquipmentBonus(userId);
        console.log('装备加成统计:', bonus);
    }
};
exports.EquipmentService = EquipmentService;
exports.EquipmentService = EquipmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(equipment_entity_1.Equipment)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], EquipmentService);
//# sourceMappingURL=equipment.service.js.map