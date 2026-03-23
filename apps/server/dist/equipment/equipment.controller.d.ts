import { EquipmentService } from './equipment.service';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Equipment, EquipmentType } from '../entities/equipment.entity';
export declare class EquipmentController {
    private equipmentService;
    private userRepo;
    private eqRepo;
    constructor(equipmentService: EquipmentService, userRepo: Repository<User>, eqRepo: Repository<Equipment>);
    getUserEquipments(req: any): Promise<{
        data: Equipment[];
        message: string;
    }>;
    equipEquipment(req: any, equipmentId: string): Promise<{
        message: string;
    }>;
    unequipEquipment(equipmentId: string): Promise<{
        message: string;
    }>;
    buyEquipment(req: any, body: {
        name: string;
        type: EquipmentType;
        rarity: string;
        price: number;
        requiredLevel: number;
        attackBonus?: number;
        defenseBonus?: number;
        hpBonus?: number;
        critRateBonus?: number;
    }): Promise<{
        data: Equipment;
        message: string;
    }>;
    sellEquipment(req: any, equipmentId: string): Promise<{
        data: {
            sellPrice: number;
        };
        message: string;
    }>;
    private calculateEquipmentValue;
}
