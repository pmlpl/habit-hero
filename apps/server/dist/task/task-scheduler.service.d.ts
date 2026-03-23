import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Boss } from '../entities/boss.entity';
export declare class TaskSchedulerService {
    private taskRepo;
    private userRepo;
    private bossRepo;
    private readonly logger;
    constructor(taskRepo: Repository<Task>, userRepo: Repository<User>, bossRepo: Repository<Boss>);
    generateDailyTasks(): Promise<void>;
    generateWeeklyTasks(): Promise<void>;
    checkUncompletedTasksAndPunish(): Promise<void>;
    applyPunishment(task: Task): Promise<void>;
    handlePlayerDeath(user: User): Promise<void>;
    private shuffleArray;
    generateDailyTasksForUser(userId: number): Promise<void>;
}
