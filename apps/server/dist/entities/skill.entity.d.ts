import { User } from './user.entity';
export declare enum SkillBranch {
    COMBAT = "combat",
    DEFENSE = "defense",
    WEALTH = "wealth"
}
export declare class Skill {
    id: number;
    name: string;
    description: string;
    branch: SkillBranch;
    tier: number;
    position: number;
    effect: {
        type: 'damage_percent' | 'exp_percent' | 'coin_percent' | 'crit_rate';
        value: number;
    };
    requiredExp: number;
    prerequisites: number[];
    iconUrl: string;
}
export declare class UserSkill {
    id: number;
    user: User;
    userId: number;
    skill: Skill;
    skillId: number;
    unlockedAt: Date;
}
