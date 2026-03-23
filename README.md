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

```plaintext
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
