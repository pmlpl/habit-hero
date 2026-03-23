import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

export enum EquipmentType {
  WEAPON = 'weapon',      // 武器 - 加攻击
  HELMET = 'helmet',      // 头盔 - 加防御/血量
  ARMOR = 'armor',        // 护甲 - 加防御
  BOOTS = 'boots',        // 鞋子 - 先预留
  ACCESSORY = 'accessory' // 饰品 - 加暴击/特殊效果
}

export enum EquipmentRarity {
  COMMON = 'common',      // 白色
  RARE = 'rare',          // 蓝色
  EPIC = 'epic',          // 紫色
  LEGENDARY = 'legendary' // 橙色
}

@Entity('equipments')
export class Equipment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: EquipmentType })
  type: EquipmentType;

  @Column({ type: 'enum', enum: EquipmentRarity })
  rarity: EquipmentRarity;

  @Column({ type: 'int', default: 0 })
  attackBonus: number;

  @Column({ type: 'int', default: 0 })
  defenseBonus: number;

  @Column({ type: 'int', default: 0 })
  hpBonus: number;

  @Column({ type: 'int', default: 0 })
  critRateBonus: number; // 暴击率加成

  @Column({ type: 'simple-json', nullable: true })
  specialEffect: {
    type: 'damage_boost' | 'exp_boost' | 'coin_boost';
    value: number;
    description: string;
  };

  @Column({ nullable: true })
  iconUrl: string;

  @Column({ type: 'int', default: 1 })
  requiredLevel: number;

  // 谁拥有这个装备
  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ type: 'boolean', default: false })
  isEquipped: boolean; // 是否已装备

  @CreateDateColumn()
  acquiredAt: Date;
}
