import { AchievementService } from './achievement.service';
export declare class AchievementController {
    private achievementService;
    constructor(achievementService: AchievementService);
    onModuleInit(): Promise<void>;
    getUserAchievements(req: any): Promise<{
        data: import("../entities/achievement.entity").UserAchievement[];
        message: string;
    }>;
    getAllAchievements(): Promise<{
        data: import("../entities/achievement.entity").Achievement[];
        message: string;
    }>;
}
