import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Achievement, AchievementType } from '../entities/achievement.entity';
import { UserAchievement } from '../entities/achievement.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class AchievementService {
  constructor(
    @InjectRepository(Achievement)
    private achRepo: Repository<Achievement>,
    @InjectRepository(UserAchievement)
    private userAchRepo: Repository<UserAchievement>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // 初始化成就数据
  async initializeAchievements(): Promise<void> {
    const count = await this.achRepo.count();
    if (count > 0) return; // 已初始化，不再执行

    const achievements = [
      {
        name: '初次胜利',
        description: '完成第一个任务',
        type: AchievementType.TASK_COUNT,
        requirement: 1,
        rewardExp: 50,
        rewardCoins: 20,
      },
      {
        name: '任务达人',
        description: '累计完成10个任务',
        type: AchievementType.TASK_COUNT,
        requirement: 10,
        rewardExp: 200,
        rewardCoins: 100,
      },
      {
        name: 'Boss猎人',
        description: '击败首个Boss',
        type: AchievementType.BOSS_DEFEAT,
        requirement: 1,
        rewardExp: 100,
      },
      {
        name: '坚持不懈',
        description: '连续打卡7天',
        type: AchievementType.STREAK_DAYS,
        requirement: 7,
        rewardExp: 300,
        rewardCoins: 150,
      },
      {
        name: '初出茅庐',
        description: '角色达到5级',
        type: AchievementType.LEVEL_REACH,
        requirement: 5,
        rewardExp: 500,
      },
    ];

    await this.achRepo.save(achievements);
  }

  // 检查成就进度（在完成任务、击败Boss等操作后调用）
  async checkAchievements(
    userId: number,
    type: AchievementType,
    increment: number = 1,
  ): Promise<void> {
    // 获取该类型的所有成就
    const achievements = await this.achRepo.find({ where: { type } });

    for (const achievement of achievements) {
      let userAch = await this.userAchRepo.findOne({
        where: { userId, achievementId: achievement.id },
      });

      if (!userAch) {
        // 首次创建记录
        userAch = this.userAchRepo.create({
          userId,
          achievementId: achievement.id,
          progress: 0,
        });
      }

      if (userAch.isCompleted) continue;

      // 更新进度
      if (
        type === AchievementType.LEVEL_REACH ||
        type === AchievementType.STREAK_DAYS
      ) {
        // 这些类型是直接设置值，不是累加
        userAch.progress = increment;
      } else {
        userAch.progress += increment;
      }

      // 检查是否完成
      if (userAch.progress >= achievement.requirement) {
        userAch.isCompleted = true;
        userAch.completedAt = new Date();

        // 发放奖励
        await this.grantRewards(userId, achievement);

        // TODO: 发送通知（WebSocket或返回值标记）
        console.log(`成就达成: ${achievement.name}`);
      }

      await this.userAchRepo.save(userAch);
    }
  }

  private async grantRewards(
    userId: number,
    achievement: Achievement,
  ): Promise<void> {
    if (achievement.rewardExp > 0) {
      await this.userRepo.increment({ id: userId }, 'exp', achievement.rewardExp);
    }
    if (achievement.rewardCoins > 0) {
      await this.userRepo.increment({ id: userId }, 'coins', achievement.rewardCoins);
    }
    // 装备奖励...
  }

  // 获取用户成就
  async getUserAchievements(userId: number): Promise<UserAchievement[]> {
    return this.userAchRepo.find({
      where: { userId },
      relations: ['achievement'],
    });
  }

  // 获取所有成就定义
  async getAllAchievements(): Promise<Achievement[]> {
    return this.achRepo.find();
  }
}
