import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Boss } from './boss.entity';

export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  GIVE_UP = 'give_up'
}

export enum TaskDifficulty {
  EASY = 1,
  NORMAL = 2,
  HARD = 3,
  EXPERT = 4,
  LEGENDARY = 5
}

export enum TaskCategory {
  MAIN = 'main',      // 主线任务
  DAILY = 'daily',    // 日常任务
  WEEKLY = 'weekly',  // 周常任务
  SIDE = 'side',      // 支线任务
}

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'enum', enum: TaskDifficulty, default: TaskDifficulty.NORMAL })
  difficulty: TaskDifficulty;

  @Column({ type: 'enum', enum: TaskCategory, default: TaskCategory.MAIN })
  category: TaskCategory;

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.PENDING })
  status: TaskStatus;

  @Column({ type: 'int', default: 0 })
  damage: number; // 对Boss造成的伤害

  @Column({ type: 'timestamp', nullable: true })
  dueDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  completedAt: Date;

  @ManyToOne(() => User, user => user.tasks)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => Boss, boss => boss.tasks, { nullable: true })
  @JoinColumn({ name: 'boss_id' })
  boss: Boss;

  @Column({ name: 'boss_id', nullable: true })
  bossId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}