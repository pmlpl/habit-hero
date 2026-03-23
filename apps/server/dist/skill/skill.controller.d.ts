import { SkillService } from './skill.service';
export declare class SkillController {
    private skillService;
    constructor(skillService: SkillService);
    onModuleInit(): Promise<void>;
    getAllSkills(): Promise<{
        data: import("../entities/skill.entity").Skill[];
        message: string;
    }>;
    getUnlockedSkills(req: any): Promise<{
        data: import("../entities/skill.entity").UserSkill[];
        message: string;
    }>;
    unlockSkill(req: any, skillId: string): Promise<{
        message: string;
    }>;
}
