import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Task, TaskCategory, TaskStatus, TaskDifficulty } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Boss, BossStatus } from '../entities/boss.entity';
import { Cron, CronExpression } from '@nestjs/schedule';

// 预设日常任务
const DAILY_TASKS = [
  { title: '早起喝水', description: '起床后喝一杯温水，开启新的一天', difficulty: TaskDifficulty.EASY },
  { title: '营养早餐', description: '吃一顿健康的早餐', difficulty: TaskDifficulty.EASY },
  { title: '运动30分钟', description: '跑步、健身或做任何运动', difficulty: TaskDifficulty.NORMAL },
  { title: '阅读学习', description: '阅读30分钟或学习新技能', difficulty: TaskDifficulty.NORMAL },
  { title: '喝水2000ml', description: '保持充足的水分摄入', difficulty: TaskDifficulty.EASY },
  { title: '冥想放松', description: '冥想或深呼吸10分钟', difficulty: TaskDifficulty.EASY },
  { title: '整理房间', description: '保持居住环境整洁', difficulty: TaskDifficulty.NORMAL },
  { title: '记账', description: '记录今天的花费', difficulty: TaskDifficulty.EASY },
  { title: '早睡早起', description: '在23点前上床睡觉', difficulty: TaskDifficulty.NORMAL },
  { title: '吃水果', description: '吃一份新鲜水果', difficulty: TaskDifficulty.EASY },
];

// 预设周常任务
const WEEKLY_TASKS = [
  { title: '整理本周花销', description: '回顾本周支出，制定下周预算', difficulty: TaskDifficulty.NORMAL },
  { title: '大扫除', description: '彻底清洁居住空间', difficulty: TaskDifficulty.HARD },
  { title: '运动3次', description: '本周累计运动至少3次', difficulty: TaskDifficulty.NORMAL },
  { title: '读完一本书', description: '完成一本书的阅读', difficulty: TaskDifficulty.HARD },
  { title: '联系家人朋友', description: '给父母或好友打个电话', difficulty: TaskDifficulty.EASY },
  { title: '学习新技能', description: '学习一项新技能或知识点', difficulty: TaskDifficulty.HARD },
  { title: '制定下周计划', description: '规划下周的目标和任务', difficulty: TaskDifficulty.NORMAL },
  { title: '户外散步', description: '去公园或户外散步1小时', difficulty: TaskDifficulty.EASY },
];

@Injectable()
export class TaskSchedulerService {
  private readonly logger = new Logger(TaskSchedulerService.name);

  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
    @InjectRepository(Boss)
    private bossRepo: Repository<Boss>,
  ) {}

  // 每天早上6点生成新的日常任务
  @Cron(CronExpression.EVERY_DAY_AT_6AM)
  async generateDailyTasks() {
    this.logger.log('Generating daily tasks for all users...');

    const users = await this.userRepo.find();

    for (const user of users) {
      // 检查今天是否已经生成过日常任务
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const existingDailyTasks = await this.taskRepo.find({
        where: {
          userId: user.id,
          category: TaskCategory.DAILY,
          createdAt: LessThan(new Date(today.getTime() + 24 * 60 * 60 * 1000)),
        },
      });

      // 如果已经有今天的日常任务，跳过
      if (existingDailyTasks.some(t => {
        const taskDate = new Date(t.createdAt);
        taskDate.setHours(0, 0, 0, 0);
        return taskDate.getTime() === today.getTime();
      })) {
        continue;
      }

      // 随机选择5个日常任务
      const selectedTasks = this.shuffleArray(DAILY_TASKS).slice(0, 5);

      for (const taskTemplate of selectedTasks) {
        const task = this.taskRepo.create({
          title: taskTemplate.title,
          description: taskTemplate.description,
          category: TaskCategory.DAILY,
          difficulty: taskTemplate.difficulty,
          status: TaskStatus.PENDING,
          userId: user.id,
          dueDate: new Date(today.getTime() + 24 * 60 * 60 * 1000), // 当天截止
        });

        await this.taskRepo.save(task);
      }
    }

    this.logger.log('Daily tasks generated successfully');
  }

  // 每周一早上6点生成新的周常任务
  @Cron('0 6 * * 1') // 每周一6点
  async generateWeeklyTasks() {
    this.logger.log('Generating weekly tasks for all users...');

    const users = await this.userRepo.find();
    const now = new Date();
    const endOfWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    for (const user of users) {
      // 随机选择3个周常任务
      const selectedTasks = this.shuffleArray(WEEKLY_TASKS).slice(0, 3);

      for (const taskTemplate of selectedTasks) {
        const task = this.taskRepo.create({
          title: taskTemplate.title,
          description: taskTemplate.description,
          category: TaskCategory.WEEKLY,
          difficulty: taskTemplate.difficulty,
          status: TaskStatus.PENDING,
          userId: user.id,
          dueDate: endOfWeek,
        });

        await this.taskRepo.save(task);
      }
    }

    this.logger.log('Weekly tasks generated successfully');
  }

  // 每天晚上11点检查未完成的任务并执行惩罚
  @Cron('0 23 * * *')
  async checkUncompletedTasksAndPunish() {
    this.logger.log('Checking uncompleted tasks and applying penalties...');

    const now = new Date();

    // 找出所有逾期未完成的日常和周常任务
    const overdueTasks = await this.taskRepo.find({
      where: {
        category: TaskCategory.DAILY,
        status: TaskStatus.PENDING,
        dueDate: LessThan(now),
      },
    });

    for (const task of overdueTasks) {
      await this.applyPunishment(task);
    }

    this.logger.log('Punishments applied');
  }

  // 惩罚机制：未完成扣血
  async applyPunishment(task: Task) {
    const user = await this.userRepo.findOne({ where: { id: task.userId } });
    if (!user) return;

    // 计算惩罚血量：越简单的任务扣越多血
    // EASY: 15 HP, NORMAL: 10 HP, HARD: 5 HP, EXPERT: 3 HP, LEGENDARY: 1 HP
    const damageMap = {
      [TaskDifficulty.EASY]: 15,
      [TaskDifficulty.NORMAL]: 10,
      [TaskDifficulty.HARD]: 5,
      [TaskDifficulty.EXPERT]: 3,
      [TaskDifficulty.LEGENDARY]: 1,
    };

    const damage = damageMap[task.difficulty] || 10;

    // 扣除血量
    user.hp = Math.max(0, user.hp - damage);
    await this.userRepo.save(user);

    // 标记任务为放弃
    task.status = TaskStatus.GIVE_UP;
    await this.taskRepo.save(task);

    this.logger.log(`User ${user.id} took ${damage} damage for not completing task ${task.id}`);

    // 检查是否死亡
    if (user.hp <= 0) {
      await this.handlePlayerDeath(user);
    }
  }

  // 死亡处理：重置用户数据
  async handlePlayerDeath(user: User) {
    this.logger.log(`User ${user.id} has died. Resetting character...`);

    // 重置等级和经验
    user.level = 1;
    user.exp = 0;

    // 重置金币
    user.coins = 0;

    // 恢复生命值
    user.hp = user.maxHp;

    // 重置连胜
    user.streakDays = 0;

    await this.userRepo.save(user);

    // 删除所有装备
    // 注意：这需要通过equipment服务来处理

    // 删除当前进行中的Boss
    const currentBoss = await this.bossRepo.findOne({
      where: { userId: user.id, status: BossStatus.ALIVE },
    });
    if (currentBoss) {
      currentBoss.status = BossStatus.ESCAPED;
      await this.bossRepo.save(currentBoss);
    }

    this.logger.log(`User ${user.id} character has been reset`);
  }

  // 辅助方法：打乱数组
  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // 手动为用户生成日常任务（用于新用户注册时）
  async generateDailyTasksForUser(userId: number) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 随机选择5个日常任务
    const selectedTasks = this.shuffleArray(DAILY_TASKS).slice(0, 5);

    for (const taskTemplate of selectedTasks) {
      const task = this.taskRepo.create({
        title: taskTemplate.title,
        description: taskTemplate.description,
        category: TaskCategory.DAILY,
        difficulty: taskTemplate.difficulty,
        status: TaskStatus.PENDING,
        userId,
        dueDate: new Date(today.getTime() + 24 * 60 * 60 * 1000),
      });

      await this.taskRepo.save(task);
    }
  }
}
