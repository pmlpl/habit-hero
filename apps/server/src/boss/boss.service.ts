import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Boss, BossStatus, BossType } from '../entities/boss.entity';
import { User } from '../entities/user.entity';
import { Hero } from '../entities/hero.entity';
import { Task, TaskStatus } from '../entities/task.entity';
import { EquipmentService } from '../equipment/equipment.service';

@Injectable()
export class BossService {
  constructor(
    @InjectRepository(Boss) private bossRepo: Repository<Boss>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Task) private taskRepo: Repository<Task>,
    @InjectRepository(Hero) private heroRepo: Repository<Hero>,
    private equipmentService: EquipmentService,
  ) {}

  async getCurrentBoss(userId: number) {
    return this.bossRepo.findOne({ where: { status: BossStatus.ALIVE, userId } });
  }

  // 获取用户的Boss历史记录
  async getBossHistory(userId: number, limit: number = 10) {
    return this.bossRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  // 放弃当前Boss
  async abandonBoss(bossId: number, userId: number) {
    const boss = await this.bossRepo.findOne({
      where: { id: bossId, userId, status: BossStatus.ALIVE },
    });

    if (!boss) {
      throw new Error('Boss不存在或已被击败');
    }

    boss.status = BossStatus.ESCAPED;
    await this.bossRepo.save(boss);
    return { message: '已放弃挑战' };
  }

  // 生成每日Boss
  async generateDailyBoss(userId: number) {
    const bossNames = ['拖延巨兽', '懒癌魔王', '焦虑幽灵', '分心术士', '放弃恶魔'];
    const randomName = bossNames[Math.floor(Math.random() * bossNames.length)];
    const difficulty = Math.floor(Math.random() * 3) + 1; // 1-3星

    const baseHp = 100 * difficulty;
    const hp = Math.floor(baseHp * (0.8 + Math.random() * 0.4));

    const boss = this.bossRepo.create({
      name: randomName,
      type: BossType.DAILY,
      totalHp: hp,
      currentHp: hp,
      difficulty,
      userId,
      deadline: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24小时后
      rewardExp: 50 * difficulty,
      rewardCoins: 20 * difficulty,
    } as DeepPartial<Boss>);

    return this.bossRepo.save(boss);
  }

  // 攻击Boss（完成任务时调用）
  async attackBoss(bossId: number, taskId: number) {
    const boss = await this.bossRepo.findOne({ where: { id: bossId } });
    const task = await this.taskRepo.findOne({ where: { id: taskId } });

    if (!boss || boss.status !== BossStatus.ALIVE) {
      throw new Error('Boss不存在或已被击败');
    }

    // 获取用户及其英雄属性
    const user = await this.userRepo.findOne({ where: { id: task.userId } });
    const hero = await this.heroRepo.findOne({ where: { userId: user.id } });

    // 获取用户装备加成
    const equipmentBonus = await this.equipmentService.calculateEquipmentBonus(user.id);

    // 基础伤害 = 任务难度 * 10 + 英雄攻击力 + 装备攻击加成
    let baseDamage = task.difficulty * 10 + hero.attack + equipmentBonus.attack;

    // 暴击计算
    const isCritical = Math.random() < (hero.critRate + equipmentBonus.critRate) / 100;
    const damage = isCritical ? baseDamage * 2 : baseDamage;
    
    // 最终伤害 = 基础伤害 + 随机浮动
    const finalDamage = Math.floor(damage + Math.random() * 20);
    
    boss.currentHp = Math.max(0, boss.currentHp - finalDamage);

    // 更新任务状态
    task.status = TaskStatus.COMPLETED;
    task.completedAt = new Date();
    task.damage = damage;
    await this.taskRepo.save(task);

    const result: any = {
      damage: finalDamage,
      isCritical,
      remainingHp: boss.currentHp,
    };

    // 检查Boss是否被击败
    if (boss.currentHp <= 0) {
      boss.status = BossStatus.DEFEATED;
      boss.defeatedAt = new Date();
      result.defeated = true;
      result.rewards = {
        exp: boss.rewardExp,
        coins: boss.rewardCoins,
      };

      // 给用户增加奖励
      await this.userRepo.increment({ id: boss.userId }, 'exp', boss.rewardExp);
      await this.userRepo.increment({ id: boss.userId }, 'coins', boss.rewardCoins);
      await this.userRepo.increment({ id: boss.userId }, 'totalTasksCompleted', 1);

      // 新增：装备掉落
      const droppedEquipment = await this.equipmentService.dropEquipment(
        boss.userId,
        boss.difficulty,
      );
      if (droppedEquipment) {
        result.droppedEquipment = droppedEquipment;
      }
    }

    await this.bossRepo.save(boss);
    return result;
  }
}