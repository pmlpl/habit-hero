import { Controller, Post, Body, HttpCode, HttpStatus, Get, Req, UseGuards, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt.strategy';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: CreateUserDto) {
    try {
      const result = await this.authService.register(dto);
      return {
        data: result,
        message: '注册成功',
      };
    } catch (error) {
      // 处理用户已存在等错误
      throw new BadRequestException(error.message);
    }
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto) {
    try {
      const result = await this.authService.login(dto);
      return {
        data: result,
        message: '登录成功',
      };
    } catch (error) {
      // 统一错误响应格式
      throw error;
    }
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Req() req: any) {
    return {
      data: req.user,
      message: '获取用户信息成功',
    };
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getFullProfile(@Req() req: any) {
    const user = await this.authService.getUserProfile(req.user.userId);
    return {
      data: user,
      message: '获取用户详细资料成功',
    };
  }

  @Post('level-up')
  @UseGuards(JwtAuthGuard)
  async levelUp(@Req() req: any) {
    const user = await this.authService.levelUp(req.user.userId);
    return {
      data: user,
      message: `恭喜！你升级到了 Lv.${user.level}！`,
    };
  }
}
