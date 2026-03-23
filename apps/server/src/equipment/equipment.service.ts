import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipment, EquipmentType, EquipmentRarity } from '../entities/equipment.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class EquipmentService {
  constructor(
    @InjectRepository(Equipment)
    private eqRepo: Repository<Equipment>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // Boss被击败时调用 - 装备掉落
  async dropEquipment(
    userId: number,
    bossDifficulty: number,
  ): Promise<Equipment | null> {
    // 掉落概率：难度越高概率越高 (30% - 70%)
    const dropChance = 0.3 + bossDifficulty * 0.1;
    if (Math.random() > dropChance) return null;

    // 决定品质
    const rarityRoll = Math.random();
    let rarity: EquipmentRarity;
    if (rarityRoll > 0.95) rarity = EquipmentRarity.LEGENDARY; // 5%
    else if (rarityRoll > 0.8) rarity = EquipmentRarity.EPIC; // 15%
    else if (rarityRoll > 0.5) rarity = EquipmentRarity.RARE; // 30%
    else rarity = EquipmentRarity.COMMON; // 50%

    // 决定类型
    const types = Object.values(EquipmentType);
    const type = types[Math.floor(Math.random() * types.length)];

    // 根据品质和类型生成属性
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

  private generateStats(
    type: EquipmentType,
    rarity: EquipmentRarity,
    difficulty: number,
  ) {
    const multiplier = {
      [EquipmentRarity.COMMON]: 1,
      [EquipmentRarity.RARE]: 1.5,
      [EquipmentRarity.EPIC]: 2.5,
      [EquipmentRarity.LEGENDARY]: 4,
    }[rarity];

    const baseValue = difficulty * 5 * multiplier;

    switch (type) {
      case EquipmentType.WEAPON:
        return {
          attackBonus: Math.floor(baseValue),
          critRateBonus: rarity === EquipmentRarity.LEGENDARY ? 10 : 0,
        };
      case EquipmentType.HELMET:
        return {
          hpBonus: Math.floor(baseValue * 2),
          defenseBonus: Math.floor(baseValue * 0.5),
        };
      case EquipmentType.ARMOR:
        return { defenseBonus: Math.floor(baseValue) };
      case EquipmentType.ACCESSORY:
        return {
          critRateBonus: Math.floor(baseValue),
          attackBonus: Math.floor(baseValue * 0.3),
        };
      default:
        return {};
    }
  }

  private generateEquipmentName(type: EquipmentType, rarity: EquipmentRarity): string {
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

  // 获取用户所有装备
  async getUserEquipments(userId: number): Promise<Equipment[]> {
    return this.eqRepo.find({ where: { userId } });
  }

  // 装备/卸下装备
  async equipEquipment(userId: number, equipmentId: number): Promise<void> {
    const equipment = await this.eqRepo.findOne({
      where: { id: equipmentId, userId },
    });

    if (!equipment) {
      throw new NotFoundException('装备不存在');
    }

    // 先卸下同类型的其他装备
    await this.eqRepo.update(
      { userId, type: equipment.type, isEquipped: true },
      { isEquipped: false },
    );

    // 装备新装备
    equipment.isEquipped = true;
    await this.eqRepo.save(equipment);

    // 更新用户属性缓存
    await this.recalculateUserStats(userId);
  }

  // 卸下装备
  async unequipEquipment(equipmentId: number): Promise<void> {
    await this.eqRepo.update({ id: equipmentId }, { isEquipped: false });
  }

  // 计算用户装备加成（攻击、防御、暴击率）
  async calculateEquipmentBonus(userId: number): Promise<{
    attack: number;
    defense: number;
    critRate: number;
  }> {
    const equipped = await this.eqRepo.find({
      where: { userId, isEquipped: true },
    });
  
    const totalAttack = equipped.reduce((sum, eq) => sum + (eq.attackBonus || 0), 0);
    const totalDefense = equipped.reduce((sum, eq) => sum + (eq.defenseBonus || 0), 0);
    const totalCrit = equipped.reduce((sum, eq) => sum + (eq.critRateBonus || 0), 0);
  
    return { attack: totalAttack, defense: totalDefense, critRate: totalCrit };
  }
  
  private async recalculateUserStats(userId: number): Promise<void> {
    const bonus = await this.calculateEquipmentBonus(userId);
  
    // TODO: 更新用户的装备加成，可以存在 Redis 或用户表中
    console.log('装备加成统计:', bonus);
  }
}
