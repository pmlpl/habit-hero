import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(dto: CreateUserDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new Error('两次输入的密码不一致');
    }

    const exists = await this.userRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new Error('用户已存在');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({
      ...dto,
      passwordHash: hashedPassword,
    });

    await this.userRepo.save(user);
    return this.generateToken(user);
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('用户不存在');

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('密码错误');

    return this.generateToken(user);
  }

  private generateToken(user: User) {
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        level: user.level,
        exp: user.exp,
        coins: user.coins,
      },
    };
  }

  async getUserProfile(userId: number) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      select: ['id', 'email', 'username', 'level', 'exp', 'coins', 'streakDays', 'totalTasksCompleted', 'avatarUrl', 'createdAt', 'hp', 'maxHp'],
    });
    if (!user) throw new UnauthorizedException('用户不存在');
    return user;
  }

  async levelUp(userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('用户不存在');

    const expNeeded = user.level * 100;

    if (user.exp < expNeeded) {
      throw new BadRequestException('经验值不足，无法升级');
    }

    // 升级逻辑：扣除经验，提升等级
    user.exp -= expNeeded;
    user.level += 1;

    await this.userRepo.save(user);

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      level: user.level,
      exp: user.exp,
      coins: user.coins,
      streakDays: user.streakDays,
      totalTasksCompleted: user.totalTasksCompleted,
      avatarUrl: user.avatarUrl,
      hp: user.hp,
      maxHp: user.maxHp,
    };
  }
}