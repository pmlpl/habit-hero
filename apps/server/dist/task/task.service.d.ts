import { Repository } from 'typeorm';
import { Task, TaskCategory } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Boss } from '../entities/boss.entity';
import { AchievementService } from '../achievement/achievement.service';
export declare class TaskService {
    private taskRepo;
    private userRepo;
    private bossRepo;
    private achievementService;
    constructor(taskRepo: Repository<Task>, userRepo: Repository<User>, bossRepo: Repository<Boss>, achievementService: AchievementService);
    createTask(userId: number, title: string, description?: string, difficulty?: number, category?: TaskCategory, bossId?: number): Promise<Task>;
    getUserTasks(userId: number, category?: TaskCategory): Promise<Task[]>;
    getTasksByCategory(userId: number, category: TaskCategory): Promise<Task[]>;
    updateTask(taskId: number, userId: number, updates: Partial<Task>): Promise<Task>;
    deleteTask(taskId: number, userId: number): Promise<{
        message: string;
    }>;
}
