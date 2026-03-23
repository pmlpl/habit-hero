import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Skill, SkillBranch } from '../entities/skill.entity';
import { UserSkill } from '../entities/skill.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class SkillService {
  constructor(
    @InjectRepository(Skill)
    private skillRepo: Repository<Skill>,
    @InjectRepository(UserSkill)
    private userSkillRepo: Repository<UserSkill>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // 系统初始化时调用，创建基础技能数据
  async initializeSkills(): Promise<void> {
    const count = await this.skillRepo.count();
    if (count > 0) return; // 已初始化，不再执行

    // 创建第一阶段技能（无前置）
    const tier1Skills = [
      {
        name: '强力打击',
        branch: SkillBranch.COMBAT,
        tier: 1,
        position: 1,
        effect: { type: 'damage_percent' as const, value: 10 },
        requiredExp: 100,
        description: '增加10%伤害输出',
      },
      {
        name: '幸运星',
        branch: SkillBranch.WEALTH,
        tier: 1,
        position: 1,
        effect: { type: 'coin_percent' as const, value: 15 },
        requiredExp: 100,
        description: '增加15%金币获得',
      },
      {
        name: '坚韧',
        branch: SkillBranch.DEFENSE,
        tier: 1,
        position: 1,
        effect: { type: 'damage_percent' as const, value: 10 },
        requiredExp: 100,
        description: '减少10%受到的伤害',
      },
    ];

    const savedTier1Skills = await this.skillRepo.save(tier1Skills);

    // 创建第二阶段技能（有前置）
    const tier2Skills = [
      {
        name: '致命一击',
        branch: SkillBranch.COMBAT,
        tier: 2,
        position: 1,
        effect: { type: 'crit_rate' as const, value: 5 },
        requiredExp: 300,
        description: '增加5%暴击率',
        prerequisites: [savedTier1Skills[0].id], // 前置：强力打击
      },
      {
        name: '经验加成',
        branch: SkillBranch.WEALTH,
        tier: 2,
        position: 1,
        effect: { type: 'exp_percent' as const, value: 20 },
        requiredExp: 300,
        description: '增加20%经验值获得',
        prerequisites: [savedTier1Skills[1].id], // 前置：幸运星
      },
    ];

    const savedTier2Skills = await this.skillRepo.save(tier2Skills);

    // 创建第三阶段技能
    const tier3Skills = [
      {
        name: '狂战士',
        branch: SkillBranch.COMBAT,
        tier: 3,
        position: 1,
        effect: { type: 'damage_percent' as const, value: 25 },
        requiredExp: 800,
        description: '增加25%伤害输出',
        prerequisites: [savedTier2Skills[0].id], // 前置：致命一击
      },
    ];

    await this.skillRepo.save(tier3Skills);
  }

  // 解锁技能
  async unlockSkill(userId: number, skillId: number): Promise<Skill> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const skill = await this.skillRepo.findOne({ where: { id: skillId } });

    if (!user || !skill) {
      throw new Error('用户或技能不存在');
    }

    // 检查是否已解锁
    const existing = await this.userSkillRepo.findOne({
      where: { userId, skillId },
    });
    if (existing) {
      throw new Error('已解锁该技能');
    }

    // 检查经验值是否足够
    if (user.exp < skill.requiredExp) {
      throw new Error(`需要${skill.requiredExp}经验值，当前${user.exp}`);
    }

    // 检查前置技能
    if (skill.prerequisites?.length > 0) {
      const unlockedCount = await this.userSkillRepo.count({
        where: {
          userId,
          skillId: In(skill.prerequisites),
        },
      });
      if (unlockedCount < skill.prerequisites.length) {
        throw new Error('未满足前置技能要求');
      }
    }

    // 扣除经验值并解锁
    await this.userRepo.decrement({ id: userId }, 'exp', skill.requiredExp);

    const userSkill = this.userSkillRepo.create({
      userId,
      skillId,
    });

    await this.userSkillRepo.save(userSkill);
    return skill;
  }

  // 获取所有技能
  async getAllSkills(): Promise<Skill[]> {
    return this.skillRepo.find();
  }

  // 获取用户已解锁的技能
  async getUserUnlockedSkills(userId: number): Promise<UserSkill[]> {
    return this.userSkillRepo.find({
      where: { userId },
      relations: ['skill'],
    });
  }

  // 获取用户技能加成（用于战斗计算）
  async getUserSkillEffects(userId: number) {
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
}
