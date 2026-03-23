import { Controller, Get, Post, UseGuards, Req, Param, HttpCode } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { SkillService } from './skill.service';

@Controller('skills')
@UseGuards(JwtAuthGuard)
export class SkillController {
  constructor(private skillService: SkillService) {}

  // 系统初始化时调用（在应用启动时自动执行）
  async onModuleInit() {
    await this.skillService.initializeSkills();
  }

  // 获取所有技能
  @Get()
  async getAllSkills() {
    const skills = await this.skillService.getAllSkills();
    return {
      data: skills,
      message: '获取技能列表成功',
    };
  }

  // 获取用户已解锁的技能
  @Get('unlocked')
  async getUnlockedSkills(@Req() req: any) {
    const userSkills = await this.skillService.getUserUnlockedSkills(
      req.user.userId,
    );
    return {
      data: userSkills,
      message: '获取已解锁技能成功',
    };
  }

  // 解锁技能
  @Post(':id/unlock')
  @HttpCode(200)
  async unlockSkill(@Req() req: any, @Param('id') skillId: string) {
    await this.skillService.unlockSkill(req.user.userId, Number(skillId));
    return {
      message: '技能解锁成功',
    };
  }
}
