import { User } from './user.entity';
export declare enum HeroClass {
    WARRIOR = "warrior",
    MAGE = "mage",
    ARCHER = "archer",
    ASSASSIN = "assassin"
}
export declare class Hero {
    id: number;
    name: string;
    heroClass: HeroClass;
    maxHp: number;
    currentHp: number;
    attack: number;
    defense: number;
    critRate: number;
    user: User;
    userId: number;
    createdAt: Date;
    updatedAt: Date;
}
