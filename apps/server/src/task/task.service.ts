import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Task, TaskStatus, TaskCategory } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Boss } from '../entities/boss.entity';
import { AchievementService } from '../achievement/achievement.service';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private taskRepo: Repository<Task>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Boss) private bossRepo: Repository<Boss>,
    private achievementService: AchievementService,
  ) {}

  async createTask(
    userId: number,
    title: string,
    description?: string,
    difficulty: number = 2,
    category: TaskCategory = TaskCategory.MAIN,
    bossId?: number,
  ) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new Error('用户不存在');

    let boss: Boss | null = null;
    let numericBossId: number | undefined;
    if (bossId) {
      numericBossId = Number(bossId);
      boss = await this.bossRepo.findOne({ where: { id: numericBossId } });
      if (!boss || boss.status !== 'alive') {
        throw new Error('Boss不存在或已被击败');
      }
    }

    const task = this.taskRepo.create({
      title,
      description,
      difficulty,
      category,
      status: TaskStatus.PENDING,
      user,
      userId,
      boss,
      bossId: numericBossId,
    } as DeepPartial<Task>);

    const createdTask = await this.taskRepo.save(task);

    // 检查任务相关成就
    await this.achievementService.checkAchievements(
      userId,
      'task_count' as any,
      1,
    );

    return createdTask;
  }

  async getUserTasks(userId: number, category?: TaskCategory) {
    const where: any = { userId };
    if (category) {
      where.category = category;
    }
    return this.taskRepo.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async getTasksByCategory(userId: number, category: TaskCategory) {
    return this.taskRepo.find({
      where: { userId, category },
      order: { createdAt: 'DESC' },
    });
  }

  async updateTask(
    taskId: number,
    userId: number,
    updates: Partial<Task>,
  ) {
    const task = await this.taskRepo.findOne({ where: { id: taskId, userId } });
    if (!task) throw new Error('任务不存在');

    Object.assign(task, updates);
    return this.taskRepo.save(task);
  }

  async deleteTask(taskId: number, userId: number) {
    const task = await this.taskRepo.findOne({ where: { id: taskId, userId } });
    if (!task) throw new Error('任务不存在');

    await this.taskRepo.remove(task);
    return { message: '任务已删除' };
  }
}