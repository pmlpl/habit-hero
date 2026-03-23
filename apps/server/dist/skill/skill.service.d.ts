import { Repository } from 'typeorm';
import { Skill } from '../entities/skill.entity';
import { UserSkill } from '../entities/skill.entity';
import { User } from '../entities/user.entity';
export declare class SkillService {
    private skillRepo;
    private userSkillRepo;
    private userRepo;
    constructor(skillRepo: Repository<Skill>, userSkillRepo: Repository<UserSkill>, userRepo: Repository<User>);
    initializeSkills(): Promise<void>;
    unlockSkill(userId: number, skillId: number): Promise<Skill>;
    getAllSkills(): Promise<Skill[]>;
    getUserUnlockedSkills(userId: number): Promise<UserSkill[]>;
    getUserSkillEffects(userId: number): Promise<{
        damageBoost: number;
        expBoost: number;
        coinBoost: number;
        critBoost: number;
    }>;
}
