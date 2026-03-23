# 打卡英雄 (HabitHero)

一个游戏化任务管理应用，让做计划像打 Boss 一样爽！

## 🎮 项目介绍

打卡英雄是一款将任务管理与 RPG 游戏元素结合的应用。通过完成任务来攻击 Boss，获得经验值和金币奖励，提升角色等级。

### 核心功能

- **任务管理**：创建、完成任务，设置难度等级和分类
- **Boss 挑战**：每日生成新的 Boss，通过完成任务来击败它
- **角色成长**：获得经验值升级，收集金币
- **装备系统**：购买、装备各种武器和防具，提升战斗力
- **技能树**：解锁被动技能，增强角色属性
- **成就系统**：完成各种成就，证明你的实力
- **游戏化体验**：伤害计算、暴击、击败奖励等游戏元素

## 🏗️ 技术栈

### 后端 (apps/server)

- **框架**: NestJS 10.x
- **数据库**: MySQL + TypeORM
- **认证**: JWT + Passport
- **语言**: TypeScript

### 前端 (apps/web)

- **框架**: React 18 + Vite 5.x
- **状态管理**: Zustand
- **数据请求**: React Query + Axios
- **UI 组件**: Ant Design 5.x
- **样式**: Tailwind CSS
- **动画**: Framer Motion

## 📦 项目结构

```
habit-hero/
├── apps/
│   ├── server/          # NestJS 后端
│   │   ├── src/
│   │   │   ├── auth/    # 认证模块
│   │   │   ├── boss/    # Boss 模块
│   │   │   ├── task/    # 任务模块
│   │   │   ├── equipment/ # 装备模块
│   │   │   ├── skill/   # 技能模块
│   │   │   ├── achievement/ # 成就模块
│   │   │   ├── entities/# 数据库实体
│   │   │   └── main.ts  # 入口文件
│   │   └── package.json
│   │
│   └── web/             # React 前端
│       ├── src/
│       │   ├── api/     # API 请求
│       │   ├── components/# 组件
│       │   ├── pages/   # 页面
│       │   ├── stores/  # 状态管理
│       │   ├── styles/  # 样式文件
│       │   └── types/   # 类型定义
│       └── package.json
│
└── README.md
```

## 🚀 快速开始

### 环境要求

- Node.js 18+
- MySQL 8+
- pnpm 或 npm

### 1. 安装依赖

```bash
# 安装后端依赖
cd apps/server
npm install

# 安装前端依赖
cd apps/web
npm install
```

### 2. 配置数据库

创建 MySQL 数据库：

```sql
CREATE DATABASE habit_hero CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. 配置环境变量

后端配置（apps/server/.env）：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=habit_hero
JWT_SECRET=your-secret-key
```

前端配置（apps/web/.env）：

```env
VITE_API_URL=http://localhost:3000
```

### 4. 初始化数据库

```bash
cd apps/server
# 执行 SQL 脚本初始化数据库表结构
mysql -u root -p habit_hero < init-mysql.sql
```

### 5. 启动项目

**启动后端：**

```bash
cd apps/server
npm run start:dev
```

**启动前端：**

```bash
cd apps/web
npm run dev
```

### 6. 访问应用

- 前端：<http://localhost:5173>
- 后端 API: <http://localhost:3000>

## 📖 使用指南

### 注册账号

1. 访问 <http://localhost:5173>
2. 切换到"注册"标签
3. 输入用户名、邮箱、密码
4. 点击"注册"

### 游戏流程

1. **生成 Boss**：登录后如果没有 Boss，点击"生成新的挑战"按钮
2. **创建任务**：点击"新建任务"按钮，选择任务分类：
   - 🎯 主线任务：红色标记，重要目标
   - 📅 日常任务：蓝色标记，每日刷新
   - 📆 周常任务：紫色标记，每周目标
   - ⭐ 支线任务：绿色标记，可选完成
3. **完成任务**：在任务列表中点击"完成"按钮攻击 Boss
4. **观看战斗**：欣赏角色的攻击动画和伤害数字特效
5. **获得奖励**：击败 Boss 后获得经验值、金币和装备掉落
6. **购买装备**：在商店中购买更好的装备提升战斗力
7. **解锁技能**：使用技能点解锁被动技能
8. **查看成就**：完成各种成就获得额外奖励

## 🔧 API 接口

### 认证接口

- `POST /auth/register` - 注册
- `POST /auth/login` - 登录
- `GET /auth/me` - 获取当前用户信息
- `GET /auth/profile` - 获取用户详细资料

### Boss 接口

- `GET /bosses/current` - 获取当前 Boss
- `POST /bosses/generate` - 生成新 Boss
- `POST /bosses/:id/attack` - 攻击 Boss
- `GET /bosses/history` - 查看历史记录
- `POST /bosses/:id/abandon` - 放弃 Boss

### 任务接口

- `GET /tasks` - 获取所有任务
- `GET /tasks/:category` - 按分类获取任务
- `POST /tasks` - 创建任务
- `PUT /tasks/:id` - 更新任务
- `DELETE /tasks/:id` - 删除任务

### 装备接口

- `GET /equipments` - 获取装备列表
- `POST /equipments/buy` - 购买装备
- `POST /equipments/:id/equip` - 装备物品
- `POST /equipments/:id/unequip` - 卸下物品
- `POST /equipments/:id/sell` - 出售物品

### 技能接口

- `GET /skills` - 获取所有技能
- `GET /skills/unlocked` - 获取已解锁技能
- `POST /skills/:id/unlock` - 解锁技能

### 成就接口

- `GET /achievements` - 获取用户成就
- `GET /achievements/definitions` - 获取成就定义

## 🎮 游戏特色

### 战斗系统
- 实时战斗动画展示
- 伤害数字弹出效果
- 暴击闪光特效
- Boss 受击抖动动画
- 动态血量反馈

### 装备系统
- 5 种装备类型：武器、护甲、头盔、靴子、饰品
- 4 种品质等级：普通、稀有、史诗、传说
- 12 种不同的装备可选
- 实时外观变化展示
- 出售回收机制

### 任务分类
- 主线任务：红色标记，重要目标
- 日常任务：蓝色标记，每日刷新
- 周常任务：紫色标记，每周目标
- 支线任务：绿色标记，可选完成

## 🗺️ 开发路线图

### Phase 1 - MVP (已完成)

- ✅ 用户认证系统
- ✅ Boss 系统
- ✅ 任务系统
- ✅ 基础游戏循环
- ✅ 装备系统
- ✅ 技能树系统
- ✅ 成就系统

### Phase 2 - 社交功能 (计划中)

- ⏳ 排行榜
- ⏳ 好友系统
- ⏳ 协作打 Boss

### Phase 3 - 更多玩法 (计划中)

- ⏳ PVP 竞技场
- ⏳ 公会系统
- ⏳ 宠物系统
- ⏳ 剧情模式

## 📄 许可证

MIT License
