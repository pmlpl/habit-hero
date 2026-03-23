import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ScheduleModule } from '@nestjs/schedule';

// Entities
import { User } from '../entities/user.entity';
import { Boss } from '../entities/boss.entity';
import { Task } from '../entities/task.entity';
import { Hero } from '../entities/hero.entity';
import { Equipment } from '../entities/equipment.entity';
import { Skill, UserSkill } from '../entities/skill.entity';
import { Achievement, UserAchievement } from '../entities/achievement.entity';

// Auth
import { AuthService } from '../auth/auth.service';
import { AuthController } from '../auth/auth.controller';
import { JwtStrategy } from '../auth/jwt.strategy';

// Boss
import { BossController } from '../boss/boss.controller';
import { BossService } from '../boss/boss.service';

// Task
import { TaskController } from '../task/task.controller';
import { TaskService } from '../task/task.service';
import { TaskSchedulerService } from '../task/task-scheduler.service';

// Equipment
import { EquipmentController } from '../equipment/equipment.controller';
import { EquipmentService } from '../equipment/equipment.service';

// Skill
import { SkillController } from '../skill/skill.controller';
import { SkillService } from '../skill/skill.service';

// Achievement
import { AchievementController } from '../achievement/achievement.controller';
import { AchievementService } from '../achievement/achievement.service';

// Shop
import { ShopController } from '../shop/shop.controller';

import {AppController} from "./app.controller";

@Module({
  imports: [
    // 配置模块
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // 数据库配置 - 使用 MySQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 3306),
        username: configService.get('DB_USER', 'root'),
        password: configService.get('DB_PASSWORD', 'password'),
        database: configService.get('DB_NAME', 'habit_hero'),
        entities: [User, Boss, Task, Hero, Equipment, Skill, UserSkill, Achievement, UserAchievement],
        synchronize: true,
        logging: false,
      }),
      inject: [ConfigService],
    }),

    // 实体注册
    TypeOrmModule.forFeature([User, Boss, Task, Hero, Equipment, Skill, UserSkill, Achievement, UserAchievement]),

    // JWT配置
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET', 'your-secret-key-change-in-production'),
        signOptions: { expiresIn: '7d' },
      }),
      inject: [ConfigService],
    }),

    // 定时任务
    ScheduleModule.forRoot(),
  ],
  controllers: [
    AppController, // Added to controllers array
    AuthController,
    BossController,
    TaskController,
    EquipmentController,
    SkillController,
    AchievementController,
    ShopController,
  ],
  providers: [
    AuthService,
    JwtStrategy,
    BossService,
    TaskService,
    TaskSchedulerService,
    EquipmentService,
    SkillService,
    AchievementService,
  ],
})
export class AppModule {}
