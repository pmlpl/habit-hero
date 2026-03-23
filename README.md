# 打卡英雄 (HabitHero)

一个游戏化任务管理应用，让做计划像打Boss一样爽！

## 🎮 项目介绍

打卡英雄是一款将任务管理与 RPG 游戏元素结合的应用。通过完成任务来攻击 Boss，获得经验值和金币奖励，提升角色等级。

### 核心功能

- **任务管理**：创建、完成任务，设置难度等级
- **Boss 挑战**：每日生成新的 Boss，通过完成任务来击败它
- **角色成长**：获得经验值升级，收集金币
- **游戏化体验**：伤害计算、暴击、击败奖励等游戏元素

## 🏗️ 技术栈

### 后端 (apps/server)

- **框架**: NestJS 10.x
- **数据库**: PostgreSQL + TypeORM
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
│       │   └── types/   # 类型定义
│       └── package.json
│
└── README.md
```

## 🚀 快速开始

### 环境要求

- Node.js 18+
- PostgreSQL 15+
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

创建 PostgreSQL 数据库：

```bash
# 使用 psql 或你熟悉的数据库管理工具
createdb habit_hero
```

### 3. 配置环境变量

后端配置（apps/server/.env）：

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=habit_hero
JWT_SECRET=your-secret-key
```

前端配置（apps/web/.env）：

```env
VITE_API_URL=http://localhost:3000
```

### 4. 启动项目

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

### 5. 访问应用

- 前端: http://localhost:5173
- 后端 API: http://localhost:3000

## 📖 使用指南

### 注册账号

1. 访问 http://localhost:5173
2. 切换到"注册"标签
3. 输入用户名、邮箱、密码
4. 点击"注册"

### 使用流程

1. **生成 Boss**：点击"生成新的挑战"按钮生成每日 Boss
2. **创建任务**：点击"新建任务"按钮创建任务
3. **完成任务**：点击任务卡片上的"完成任务"按钮攻击 Boss
4. **获得奖励**：击败 Boss 后获得经验值和金币

## 🔧 API 接口

### 认证接口

- `POST /auth/register` - 注册
- `POST /auth/login` - 登录
- `GET /auth/me` - 获取当前用户信息

### Boss 接口

- `GET /bosses/current` - 获取当前 Boss
- `POST /bosses/generate` - 生成新 Boss
- `POST /bosses/:id/attack` - 攻击 Boss

### 任务接口

- `GET /tasks` - 获取任务列表
- `POST /tasks` - 创建任务

## 🗺️ 开发路线图

### Phase 1 - MVP (已完成)

- ✅ 用户认证系统
- ✅ Boss 系统
- ✅ 任务系统
- ✅ 基础游戏循环

### Phase 2 - 游戏化增强 (计划中)

- ⏳ 装备系统
- ⏳ 技能树系统
- ⏳ 成就系统
- ⏳ Boss 多样化

### Phase 3 - 社交功能 (计划中)

- ⏳ 排行榜
- ⏳ 好友系统
- ⏳ 协作打 Boss

## 📄 许可证

MIT License
