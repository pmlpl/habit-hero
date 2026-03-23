import { TaskService } from './task.service';
import { TaskCategory, TaskStatus } from '../entities/task.entity';
export declare class TaskController {
    private taskService;
    constructor(taskService: TaskService);
    getTasks(req: any, category?: TaskCategory): Promise<{
        data: import("../entities/task.entity").Task[];
        message: string;
    }>;
    getTasksByCategory(req: any, category: TaskCategory): Promise<{
        data: import("../entities/task.entity").Task[];
        message: string;
    }>;
    createTask(req: any, body: {
        title: string;
        description?: string;
        difficulty?: number;
        category?: TaskCategory;
        bossId?: string | number;
        dueDate?: string;
    }): Promise<{
        data: import("../entities/task.entity").Task;
        message: string;
    }>;
    updateTask(req: any, id: string, body: Partial<{
        title: string;
        description: string;
        difficulty: number;
        category: TaskCategory;
        status: TaskStatus;
        dueDate: Date;
    }>): Promise<{
        data: import("../entities/task.entity").Task;
        message: string;
    }>;
    deleteTask(req: any, id: string): Promise<{
        message: string;
    }>;
}
