"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ormConfig = void 0;
const user_entity_1 = require("../entities/user.entity");
const boss_entity_1 = require("../entities/boss.entity");
const task_entity_1 = require("../entities/task.entity");
const hero_entity_1 = require("../entities/hero.entity");
exports.ormConfig = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'habit_hero',
    entities: [user_entity_1.User, boss_entity_1.Boss, task_entity_1.Task, hero_entity_1.Hero],
    synchronize: process.env.NODE_ENV !== 'production',
    logging: process.env.NODE_ENV === 'development',
};
//# sourceMappingURL=ormconfig.js.map