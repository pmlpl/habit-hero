import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

export enum HeroClass {
  WARRIOR = 'warrior',
  MAGE = 'mage',
  ARCHER = 'archer',
  ASSASSIN = 'assassin'
}

@Entity('heroes')
export class Hero {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: HeroClass, default: HeroClass.WARRIOR })
  heroClass: HeroClass;

  @Column({ type: 'int', default: 100 })
  maxHp: number;

  @Column({ type: 'int', default: 100 })
  currentHp: number;

  @Column({ type: 'int', default: 10 })
  attack: number;

  @Column({ type: 'int', default: 5 })
  defense: number;

  @Column({ type: 'int', default: 5 })
  critRate: number; // 暴击率 %

  @OneToOne(() => User, user => user.hero)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}