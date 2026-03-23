import { Hero } from './hero.entity';
import { Task } from './task.entity';
export declare enum UserStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    BANNED = "banned"
}
export declare class User {
    id: number;
    email: string;
    passwordHash: string;
    username: string;
    avatarUrl: string;
    level: number;
    exp: number;
    coins: number;
    streakDays: number;
    totalTasksCompleted: number;
    hp: number;
    maxHp: number;
    status: UserStatus;
    lastCheckIn: Date;
    createdAt: Date;
    updatedAt: Date;
    hero: Hero;
    tasks: Task[];
}
