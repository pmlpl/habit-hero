import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { BossService } from './boss.service';

@Controller('bosses')
@UseGuards(JwtAuthGuard)
export class BossController {
  constructor(private bossService: BossService) {}

  @Get('current')
  async getCurrentBoss(@Req() req: any) {
    const boss = await this.bossService.getCurrentBoss(req.user.userId);
    return {
      data: boss,
      message: boss ? '获取当前Boss成功' : '暂无活跃Boss',
    };
  }

  @Post('generate')
  async generateBoss(@Req() req: any) {
    const boss = await this.bossService.generateDailyBoss(req.user.userId);
    return {
      data: boss,
      message: '生成新Boss成功',
    };
  }

  @Post(':id/attack')
  async attackBoss(
    @Req() req: any,
    @Param('id') bossId: string,
    @Body('taskId') taskId: string
  ) {
    const result = await this.bossService.attackBoss(Number(bossId), Number(taskId));
    return {
      data: result,
      message: result.defeated ? '击败Boss成功' : '攻击Boss成功',
    };
  }

  // 获取Boss历史记录
  @Get('history')
  async getBossHistory(@Req() req: any) {
    const history = await this.bossService.getBossHistory(req.user.userId);
    return {
      data: history,
      message: '获取Boss历史记录成功',
    };
  }

  // 放弃Boss
  @Post(':id/abandon')
  async abandonBoss(@Req() req: any, @Param('id') bossId: string) {
    const result = await this.bossService.abandonBoss(Number(bossId), req.user.userId);
    return {
      message: result.message,
    };
  }
}
