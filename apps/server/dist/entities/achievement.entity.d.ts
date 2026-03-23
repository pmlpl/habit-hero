import { User } from './user.entity';
export declare enum AchievementType {
    TASK_COUNT = "task_count",
    BOSS_DEFEAT = "boss_defeat",
    STREAK_DAYS = "streak_days",
    LEVEL_REACH = "level_reach",
    EQUIPMENT_COLLECT = "equipment_collect",
    CRITICAL_HIT = "critical_hit"
}
export declare class Achievement {
    id: number;
    name: string;
    description: string;
    type: AchievementType;
    requirement: number;
    rewardExp: number;
    rewardCoins: number;
    badgeIcon: string;
    rewardEquipment: {
        equipmentId: string;
        chance: number;
    };
}
export declare class UserAchievement {
    id: number;
    user: User;
    userId: number;
    achievement: Achievement;
    achievementId: number;
    progress: number;
    isCompleted: boolean;
    completedAt: Date;
}
