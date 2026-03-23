import { User } from './user.entity';
import { Task } from './task.entity';
export declare enum BossStatus {
    ALIVE = "alive",
    DEFEATED = "defeated",
    ESCAPED = "escaped"
}
export declare enum BossType {
    DAILY = "daily",
    WEEKLY = "weekly",
    MONTHLY = "monthly",
    EVENT = "event"
}
export declare class Boss {
    id: number;
    name: string;
    description: string;
    type: BossType;
    totalHp: number;
    currentHp: number;
    difficulty: number;
    status: BossStatus;
    rewardExp: number;
    rewardCoins: number;
    deadline: Date;
    defeatedAt: Date;
    user: User;
    userId: number;
    tasks: Task[];
    createdAt: Date;
    updatedAt: Date;
}
