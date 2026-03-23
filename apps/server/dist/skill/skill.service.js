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
exports.SkillService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const skill_entity_1 = require("../entities/skill.entity");
const skill_entity_2 = require("../entities/skill.entity");
const user_entity_1 = require("../entities/user.entity");
let SkillService = class SkillService {
    constructor(skillRepo, userSkillRepo, userRepo) {
        this.skillRepo = skillRepo;
        this.userSkillRepo = userSkillRepo;
        this.userRepo = userRepo;
    }
    async initializeSkills() {
        const count = await this.skillRepo.count();
        if (count > 0)
            return;
        const tier1Skills = [
            {
                name: '强力打击',
                branch: skill_entity_1.SkillBranch.COMBAT,
                tier: 1,
                position: 1,
                effect: { type: 'damage_percent', value: 10 },
                requiredExp: 100,
                description: '增加10%伤害输出',
            },
            {
                name: '幸运星',
                branch: skill_entity_1.SkillBranch.WEALTH,
                tier: 1,
                position: 1,
                effect: { type: 'coin_percent', value: 15 },
                requiredExp: 100,
                description: '增加15%金币获得',
            },
            {
                name: '坚韧',
                branch: skill_entity_1.SkillBranch.DEFENSE,
                tier: 1,
                position: 1,
                effect: { type: 'damage_percent', value: 10 },
                requiredExp: 100,
                description: '减少10%受到的伤害',
            },
        ];
        const savedTier1Skills = await this.skillRepo.save(tier1Skills);
        const tier2Skills = [
            {
                name: '致命一击',
                branch: skill_entity_1.SkillBranch.COMBAT,
                tier: 2,
                position: 1,
                effect: { type: 'crit_rate', value: 5 },
                requiredExp: 300,
                description: '增加5%暴击率',
                prerequisites: [savedTier1Skills[0].id],
            },
            {
                name: '经验加成',
                branch: skill_entity_1.SkillBranch.WEALTH,
                tier: 2,
                position: 1,
                effect: { type: 'exp_percent', value: 20 },
                requiredExp: 300,
                description: '增加20%经验值获得',
                prerequisites: [savedTier1Skills[1].id],
            },
        ];
        const savedTier2Skills = await this.skillRepo.save(tier2Skills);
        const tier3Skills = [
            {
                name: '狂战士',
                branch: skill_entity_1.SkillBranch.COMBAT,
                tier: 3,
                position: 1,
                effect: { type: 'damage_percent', value: 25 },
                requiredExp: 800,
                description: '增加25%伤害输出',
                prerequisites: [savedTier2Skills[0].id],
            },
        ];
        await this.skillRepo.save(tier3Skills);
    }
    async unlockSkill(userId, skillId) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        const skill = await this.skillRepo.findOne({ where: { id: skillId } });
        if (!user || !skill) {
            throw new Error('用户或技能不存在');
        }
        const existing = await this.userSkillRepo.findOne({
            where: { userId, skillId },
        });
        if (existing) {
            throw new Error('已解锁该技能');
        }
        if (user.exp < skill.requiredExp) {
            throw new Error(`需要${skill.requiredExp}经验值，当前${user.exp}`);
        }
        if (skill.prerequisites?.length > 0) {
            const unlockedCount = await this.userSkillRepo.count({
                where: {
                    userId,
                    skillId: (0, typeorm_2.In)(skill.prerequisites),
                },
            });
            if (unlockedCount < skill.prerequisites.length) {
                throw new Error('未满足前置技能要求');
            }
        }
        await this.userRepo.decrement({ id: userId }, 'exp', skill.requiredExp);
        const userSkill = this.userSkillRepo.create({
            userId,
            skillId,
        });
        await this.userSkillRepo.save(userSkill);
        return skill;
    }
    async getAllSkills() {
        return this.skillRepo.find();
    }
    async getUserUnlockedSkills(userId) {
        return this.userSkillRepo.find({
            where: { userId },
            relations: ['skill'],
        });
    }
    async getUserSkillEffects(userId) {
        const userSkills = await this.userSkillRepo.find({
            where: { userId },
            relations: ['skill'],
        });
        const effects = {
            damageBoost: 0,
            expBoost: 0,
            coinBoost: 0,
            critBoost: 0,
        };
        userSkills.forEach((us) => {
            const effect = us.skill.effect;
            switch (effect.type) {
                case 'damage_percent':
                    effects.damageBoost += effect.value;
                    break;
                case 'exp_percent':
                    effects.expBoost += effect.value;
                    break;
                case 'coin_percent':
                    effects.coinBoost += effect.value;
                    break;
                case 'crit_rate':
                    effects.critBoost += effect.value;
                    break;
            }
        });
        return effects;
    }
};
exports.SkillService = SkillService;
exports.SkillService = SkillService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(skill_entity_1.Skill)),
    __param(1, (0, typeorm_1.InjectRepository)(skill_entity_2.UserSkill)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SkillService);
//# sourceMappingURL=skill.service.js.map