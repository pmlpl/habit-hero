import { User } from './user.entity';
import { Boss } from './boss.entity';
export declare enum TaskStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    GIVE_UP = "give_up"
}
export declare enum TaskDifficulty {
    EASY = 1,
    NORMAL = 2,
    HARD = 3,
    EXPERT = 4,
    LEGENDARY = 5
}
export declare enum TaskCategory {
    MAIN = "main",
    DAILY = "daily",
    WEEKLY = "weekly",
    SIDE = "side"
}
export declare class Task {
    id: number;
    title: string;
    description: string;
    difficulty: TaskDifficulty;
    category: TaskCategory;
    status: TaskStatus;
    damage: number;
    dueDate: Date;
    completedAt: Date;
    user: User;
    userId: number;
    boss: Boss;
    bossId: number;
    createdAt: Date;
    updatedAt: Date;
}
