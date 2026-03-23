import { Repository } from 'typeorm';
import { Achievement, AchievementType } from '../entities/achievement.entity';
import { UserAchievement } from '../entities/achievement.entity';
import { User } from '../entities/user.entity';
export declare class AchievementService {
    private achRepo;
    private userAchRepo;
    private userRepo;
    constructor(achRepo: Repository<Achievement>, userAchRepo: Repository<UserAchievement>, userRepo: Repository<User>);
    initializeAchievements(): Promise<void>;
    checkAchievements(userId: number, type: AchievementType, increment?: number): Promise<void>;
    private grantRewards;
    getUserAchievements(userId: number): Promise<UserAchievement[]>;
    getAllAchievements(): Promise<Achievement[]>;
}
