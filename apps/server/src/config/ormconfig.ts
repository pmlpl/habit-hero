import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Boss } from '../entities/boss.entity';
import { Task } from '../entities/task.entity';
import { Hero } from '../entities/hero.entity';

export const ormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'habit_hero',
  entities: [User, Boss, Task, Hero],
  synchronize: process.env.NODE_ENV !== 'production', // 开发环境自动同步
  logging: process.env.NODE_ENV === 'development',
};