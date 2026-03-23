import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { AchievementService } from './achievement.service';

@Controller('achievements')
@UseGuards(JwtAuthGuard)
export class AchievementController {
  constructor(private achievementService: AchievementService) {}

  // 系统初始化时调用（在应用启动时自动执行）
  async onModuleInit() {
    await this.achievementService.initializeAchievements();
  }

  // 获取用户所有成就
  @Get()
  async getUserAchievements(@Req() req: any) {
    const achievements = await this.achievementService.getUserAchievements(
      req.user.userId,
    );
    return {
      data: achievements,
      message: '获取成就列表成功',
    };
  }

  // 获取所有成就定义
  @Get('definitions')
  async getAllAchievements() {
    const achievements = await this.achievementService.getAllAchievements();
    return {
      data: achievements,
      message: '获取成就定义成功',
    };
  }
}
