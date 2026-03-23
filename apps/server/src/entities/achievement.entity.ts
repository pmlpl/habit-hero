import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

export enum AchievementType {
  TASK_COUNT = 'task_count',           // 完成X个任务
  BOSS_DEFEAT = 'boss_defeat',         // 击败X个Boss
  STREAK_DAYS = 'streak_days',         // 连续打卡X天
  LEVEL_REACH = 'level_reach',         // 达到X级
  EQUIPMENT_COLLECT = 'equipment_collect', // 收集X件装备
  CRITICAL_HIT = 'critical_hit',       // 暴击X次
}

@Entity('achievements')
export class Achievement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: AchievementType })
  type: AchievementType;

  @Column({ type: 'int' })
  requirement: number; // 达成条件数值

  @Column({ type: 'int', default: 0 })
  rewardExp: number;

  @Column({ type: 'int', default: 0 })
  rewardCoins: number;

  @Column({ nullable: true })
  badgeIcon: string; // 徽章图标

  @Column({ type: 'simple-json', nullable: true })
  rewardEquipment: {
    equipmentId: string;
    chance: number; // 掉落概率
  };
}

@Entity('user_achievements')
export class UserAchievement {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => Achievement)
  @JoinColumn({ name: 'achievement_id' })
  achievement: Achievement;

  @Column({ name: 'achievement_id' })
  achievementId: number;

  @Column({ type: 'int', default: 0 })
  progress: number; // 当前进度

  @Column({ type: 'boolean', default: false })
  isCompleted: boolean;

  @CreateDateColumn()
  completedAt: Date;
}
