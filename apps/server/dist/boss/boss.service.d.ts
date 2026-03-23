import { Repository } from 'typeorm';
import { Boss } from '../entities/boss.entity';
import { User } from '../entities/user.entity';
import { Hero } from '../entities/hero.entity';
import { Task } from '../entities/task.entity';
import { EquipmentService } from '../equipment/equipment.service';
export declare class BossService {
    private bossRepo;
    private userRepo;
    private taskRepo;
    private heroRepo;
    private equipmentService;
    constructor(bossRepo: Repository<Boss>, userRepo: Repository<User>, taskRepo: Repository<Task>, heroRepo: Repository<Hero>, equipmentService: EquipmentService);
    getCurrentBoss(userId: number): Promise<Boss>;
    getBossHistory(userId: number, limit?: number): Promise<Boss[]>;
    abandonBoss(bossId: number, userId: number): Promise<{
        message: string;
    }>;
    generateDailyBoss(userId: number): Promise<Boss>;
    attackBoss(bossId: number, taskId: number): Promise<any>;
}
