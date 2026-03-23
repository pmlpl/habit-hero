import { Repository } from 'typeorm';
import { Equipment } from '../entities/equipment.entity';
import { User } from '../entities/user.entity';
export declare class EquipmentService {
    private eqRepo;
    private userRepo;
    constructor(eqRepo: Repository<Equipment>, userRepo: Repository<User>);
    dropEquipment(userId: number, bossDifficulty: number): Promise<Equipment | null>;
    private generateStats;
    private generateEquipmentName;
    getUserEquipments(userId: number): Promise<Equipment[]>;
    equipEquipment(userId: number, equipmentId: number): Promise<void>;
    unequipEquipment(equipmentId: number): Promise<void>;
    calculateEquipmentBonus(userId: number): Promise<{
        attack: number;
        defense: number;
        critRate: number;
    }>;
    private recalculateUserStats;
}
