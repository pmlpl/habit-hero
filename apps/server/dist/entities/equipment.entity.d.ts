import { User } from './user.entity';
export declare enum EquipmentType {
    WEAPON = "weapon",
    HELMET = "helmet",
    ARMOR = "armor",
    BOOTS = "boots",
    ACCESSORY = "accessory"
}
export declare enum EquipmentRarity {
    COMMON = "common",
    RARE = "rare",
    EPIC = "epic",
    LEGENDARY = "legendary"
}
export declare class Equipment {
    id: number;
    name: string;
    type: EquipmentType;
    rarity: EquipmentRarity;
    attackBonus: number;
    defenseBonus: number;
    hpBonus: number;
    critRateBonus: number;
    specialEffect: {
        type: 'damage_boost' | 'exp_boost' | 'coin_boost';
        value: number;
        description: string;
    };
    iconUrl: string;
    requiredLevel: number;
    user: User;
    userId: number;
    isEquipped: boolean;
    acquiredAt: Date;
}
