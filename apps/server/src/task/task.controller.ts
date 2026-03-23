import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req, Query } from '@nestjs/common';
import { TaskService } from './task.service';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { TaskCategory, TaskStatus } from '../entities/task.entity';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Get()
  async getTasks(
    @Req() req: any,
    @Query('category') category?: TaskCategory,
  ) {
    const tasks = await this.taskService.getUserTasks(req.user.userId, category);
    return {
      data: tasks,
      message: '获取任务列表成功',
    };
  }

  @Get(':category')
  async getTasksByCategory(
    @Req() req: any,
    @Param('category') category: TaskCategory,
  ) {
    const tasks = await this.taskService.getTasksByCategory(req.user.userId, category);
    return {
      data: tasks,
      message: '获取分类任务成功',
    };
  }

  @Post()
  async createTask(
    @Req() req: any,
    @Body() body: {
      title: string;
      description?: string;
      difficulty?: number;
      category?: TaskCategory;
      bossId?: string | number;
      dueDate?: string;
    },
  ) {
    const numericBossId = body.bossId ? Number(body.bossId) : undefined;
    const task = await this.taskService.createTask(
      req.user.userId,
      body.title,
      body.description,
      body.difficulty || 2,
      body.category || TaskCategory.MAIN,
      numericBossId,
    );
    return {
      data: task,
      message: '任务创建成功',
    };
  }

  @Put(':id')
  async updateTask(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: Partial<{
      title: string;
      description: string;
      difficulty: number;
      category: TaskCategory;
      status: TaskStatus;
      dueDate: Date;
    }>,
  ) {
    const task = await this.taskService.updateTask(
      Number(id),
      req.user.userId,
      body,
    );
    return {
      data: task,
      message: '任务更新成功',
    };
  }

  @Delete(':id')
  async deleteTask(
    @Req() req: any,
    @Param('id') id: string,
  ) {
    const result = await this.taskService.deleteTask(Number(id), req.user.userId);
    return result;
  }
}
