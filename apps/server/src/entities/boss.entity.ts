import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Task } from './task.entity';

export enum BossStatus {
  ALIVE = 'alive',
  DEFEATED = 'defeated',
  ESCAPED = 'escaped'
}

export enum BossType {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  EVENT = 'event'
}

@Entity('bosses')
export class Boss {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'enum', enum: BossType, default: BossType.DAILY })
  type: BossType;

  @Column({ type: 'int' })
  totalHp: number;

  @Column({ type: 'int', default: 0 })
  currentHp: number;

  @Column({ type: 'int', default: 1 })
  difficulty: number; // 1-5星

  @Column({ type: 'enum', enum: BossStatus, default: BossStatus.ALIVE })
  status: BossStatus;

  @Column({ type: 'int', default: 50 })
  rewardExp: number;

  @Column({ type: 'int', default: 20 })
  rewardCoins: number;

  @Column({ type: 'timestamp', nullable: true })
  deadline: Date;

  @Column({ type: 'timestamp', nullable: true })
  defeatedAt: Date;

  @ManyToOne(() => User, user => user.id, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id', nullable: true })
  userId: number;

  @OneToMany(() => Task, task => task.boss)
  tasks: Task[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}