import { BossService } from './boss.service';
export declare class BossController {
    private bossService;
    constructor(bossService: BossService);
    getCurrentBoss(req: any): Promise<{
        data: import("../entities/boss.entity").Boss;
        message: string;
    }>;
    generateBoss(req: any): Promise<{
        data: import("../entities/boss.entity").Boss;
        message: string;
    }>;
    attackBoss(req: any, bossId: string, taskId: string): Promise<{
        data: any;
        message: string;
    }>;
    getBossHistory(req: any): Promise<{
        data: import("../entities/boss.entity").Boss[];
        message: string;
    }>;
    abandonBoss(req: any, bossId: string): Promise<{
        message: string;
    }>;
}
