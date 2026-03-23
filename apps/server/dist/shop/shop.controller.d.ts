import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
export declare class ShopController {
    private userRepo;
    constructor(userRepo: Repository<User>);
    getShopItems(): Promise<{
        data: {
            id: string;
            name: string;
            type: string;
            price: number;
            description: string;
            effect: string;
        }[];
        message: string;
    }>;
    buyHealthPotion(req: any, type: 'small' | 'medium' | 'large'): Promise<{
        data: {
            healAmount: number;
            remainingCoins: number;
            currentHp: number;
            maxHp: number;
        };
        message: string;
    }>;
}
