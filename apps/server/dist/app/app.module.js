"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const schedule_1 = require("@nestjs/schedule");
const user_entity_1 = require("../entities/user.entity");
const boss_entity_1 = require("../entities/boss.entity");
const task_entity_1 = require("../entities/task.entity");
const hero_entity_1 = require("../entities/hero.entity");
const equipment_entity_1 = require("../entities/equipment.entity");
const skill_entity_1 = require("../entities/skill.entity");
const achievement_entity_1 = require("../entities/achievement.entity");
const auth_service_1 = require("../auth/auth.service");
const auth_controller_1 = require("../auth/auth.controller");
const jwt_strategy_1 = require("../auth/jwt.strategy");
const boss_controller_1 = require("../boss/boss.controller");
const boss_service_1 = require("../boss/boss.service");
const task_controller_1 = require("../task/task.controller");
const task_service_1 = require("../task/task.service");
const task_scheduler_service_1 = require("../task/task-scheduler.service");
const equipment_controller_1 = require("../equipment/equipment.controller");
const equipment_service_1 = require("../equipment/equipment.service");
const skill_controller_1 = require("../skill/skill.controller");
const skill_service_1 = require("../skill/skill.service");
const achievement_controller_1 = require("../achievement/achievement.controller");
const achievement_service_1 = require("../achievement/achievement.service");
const shop_controller_1 = require("../shop/shop.controller");
const app_controller_1 = require("./app.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: 'mysql',
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 3306),
                    username: configService.get('DB_USER', 'root'),
                    password: configService.get('DB_PASSWORD', 'password'),
                    database: configService.get('DB_NAME', 'habit_hero'),
                    entities: [user_entity_1.User, boss_entity_1.Boss, task_entity_1.Task, hero_entity_1.Hero, equipment_entity_1.Equipment, skill_entity_1.Skill, skill_entity_1.UserSkill, achievement_entity_1.Achievement, achievement_entity_1.UserAchievement],
                    synchronize: true,
                    logging: false,
                }),
                inject: [config_1.ConfigService],
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, boss_entity_1.Boss, task_entity_1.Task, hero_entity_1.Hero, equipment_entity_1.Equipment, skill_entity_1.Skill, skill_entity_1.UserSkill, achievement_entity_1.Achievement, achievement_entity_1.UserAchievement]),
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    secret: configService.get('JWT_SECRET', 'your-secret-key-change-in-production'),
                    signOptions: { expiresIn: '7d' },
                }),
                inject: [config_1.ConfigService],
            }),
            schedule_1.ScheduleModule.forRoot(),
        ],
        controllers: [
            app_controller_1.AppController,
            auth_controller_1.AuthController,
            boss_controller_1.BossController,
            task_controller_1.TaskController,
            equipment_controller_1.EquipmentController,
            skill_controller_1.SkillController,
            achievement_controller_1.AchievementController,
            shop_controller_1.ShopController,
        ],
        providers: [
            auth_service_1.AuthService,
            jwt_strategy_1.JwtStrategy,
            boss_service_1.BossService,
            task_service_1.TaskService,
            task_scheduler_service_1.TaskSchedulerService,
            equipment_service_1.EquipmentService,
            skill_service_1.SkillService,
            achievement_service_1.AchievementService,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map