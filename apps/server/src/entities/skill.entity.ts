import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

export enum SkillBranch {
  COMBAT = 'combat',     // 战斗系 - 增加伤害
  DEFENSE = 'defense',   // 防御系 - 增加生存
  WEALTH = 'wealth',     // 财富系 - 增加奖励
}

@Entity('skills')
export class Skill {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: SkillBranch })
  branch: SkillBranch;

  @Column({ type: 'int' })
  tier: number; // 第几层 (1-5)

  @Column({ type: 'int' })
  position: number; // 同一层的位置，用于可视化

  @Column({ type: 'simple-json' })
  effect: {
    type: 'damage_percent' | 'exp_percent' | 'coin_percent' | 'crit_rate';
    value: number;
  };

  @Column({ type: 'int' })
  requiredExp: number; // 解锁所需经验值

  @Column({ type: 'simple-json', nullable: true })
  prerequisites: number[]; // 前置技能ID数组

  @Column({ nullable: true })
  iconUrl: string;
}

// 用户已解锁的技能关联表
@Entity('user_skills')
export class UserSkill {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => Skill)
  @JoinColumn({ name: 'skill_id' })
  skill: Skill;

  @Column({ name: 'skill_id' })
  skillId: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  unlockedAt: Date;
}
