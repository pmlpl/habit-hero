-- MySQL 数据库初始化脚本
-- 运行：mysql -u root -p < init-mysql.sql

CREATE DATABASE IF NOT EXISTS habit_hero DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE habit_hero;

-- users 表
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  username VARCHAR(255) UNIQUE NOT NULL,
  avatar_url VARCHAR(255) NULL,
  level INT DEFAULT 1,
  exp INT DEFAULT 0,
  coins INT DEFAULT 100,
  streak_days INT DEFAULT 0,
  total_tasks_completed INT DEFAULT 0,
  status ENUM('active', 'inactive', 'banned') DEFAULT 'active',
  last_check_in TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- heroes 表
CREATE TABLE IF NOT EXISTS heroes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  hero_class ENUM('warrior', 'mage', 'archer', 'assassin') DEFAULT 'warrior',
  max_hp INT DEFAULT 100,
  current_hp INT DEFAULT 100,
  attack INT DEFAULT 10,
  defense INT DEFAULT 5,
  crit_rate INT DEFAULT 5,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY uk_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- bosses 表
CREATE TABLE IF NOT EXISTS bosses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NULL,
  type ENUM('daily', 'weekly', 'monthly', 'event') DEFAULT 'daily',
  total_hp INT NOT NULL,
  current_hp INT DEFAULT 0,
  difficulty INT DEFAULT 1,
  status ENUM('alive', 'defeated', 'escaped') DEFAULT 'alive',
  reward_exp INT DEFAULT 50,
  reward_coins INT DEFAULT 20,
  deadline TIMESTAMP NULL,
  defeated_at TIMESTAMP NULL,
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user_status (user_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- tasks 表
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  difficulty INT DEFAULT 2,
  status ENUM('pending', 'in_progress', 'completed', 'give_up') DEFAULT 'pending',
  damage INT DEFAULT 0,
  due_date TIMESTAMP NULL,
  completed_at TIMESTAMP NULL,
  user_id INT NOT NULL,
  boss_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (boss_id) REFERENCES bosses(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- equipments 表
CREATE TABLE IF NOT EXISTS equipments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type ENUM('weapon', 'helmet', 'armor', 'boots', 'accessory') NOT NULL,
  rarity ENUM('common', 'rare', 'epic', 'legendary') NOT NULL,
  attack_bonus INT DEFAULT 0,
  defense_bonus INT DEFAULT 0,
  hp_bonus INT DEFAULT 0,
  crit_rate_bonus INT DEFAULT 0,
  special_effect JSON NULL,
  icon_url VARCHAR(255) NULL,
  required_level INT DEFAULT 1,
  user_id INT NOT NULL,
  is_equipped BOOLEAN DEFAULT FALSE,
  acquired_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_equipped (user_id, is_equipped),
  INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- skills 表
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  branch ENUM('combat', 'defense', 'wealth') NOT NULL,
  tier INT NOT NULL,
  position INT NOT NULL,
  effect JSON NOT NULL,
  required_exp INT NOT NULL,
  prerequisites JSON NULL,
  icon_url VARCHAR(255) NULL,
  INDEX idx_branch_tier (branch, tier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- user_skills 表
CREATE TABLE IF NOT EXISTS user_skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  skill_id INT NOT NULL,
  unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,
  UNIQUE KEY uk_user_skill (user_id, skill_id),
  INDEX idx_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- achievements 表
CREATE TABLE IF NOT EXISTS achievements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  type ENUM('task_count', 'boss_defeat', 'streak_days', 'level_reach', 'equipment_collect', 'critical_hit') NOT NULL,
  requirement INT NOT NULL,
  reward_exp INT DEFAULT 0,
  reward_coins INT DEFAULT 0,
  badge_icon VARCHAR(255) NULL,
  reward_equipment JSON NULL,
  INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- user_achievements 表
CREATE TABLE IF NOT EXISTS user_achievements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  achievement_id INT NOT NULL,
  progress INT DEFAULT 0,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (achievement_id) REFERENCES achievements(id) ON DELETE CASCADE,
  UNIQUE KEY uk_user_achievement (user_id, achievement_id),
  INDEX idx_user (user_id),
  INDEX idx_status (is_completed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入初始技能数据
INSERT INTO skills (name, description, branch, tier, position, effect, required_exp) VALUES
('强力打击', '增加10%伤害输出', 'combat', 1, 1, '{"type": "damage_percent", "value": 10}', 100),
('致命一击', '增加5%暴击率', 'combat', 2, 1, '{"type": "crit_rate", "value": 5}', 300),
('狂战士', '增加25%伤害输出', 'combat', 3, 1, '{"type": "damage_percent", "value": 25}', 800),
('幸运星', '增加15%金币获得', 'wealth', 1, 1, '{"type": "coin_percent", "value": 15}', 100),
('经验加成', '增加20%经验值获得', 'wealth', 2, 1, '{"type": "exp_percent", "value": 20}', 300),
('坚韧', '减少10%受到的伤害', 'defense', 1, 1, '{"type": "damage_reduction", "value": 10}', 100);

-- 插入初始成就数据
INSERT INTO achievements (name, description, type, requirement, reward_exp, reward_coins) VALUES
('初次胜利', '完成第一个任务', 'task_count', 1, 50, 20),
('任务达人', '累计完成10个任务', 'task_count', 10, 200, 100),
('Boss猎人', '击败首个Boss', 'boss_defeat', 1, 100, 0),
('坚持不懈', '连续打卡7天', 'streak_days', 7, 300, 150),
('初出茅庐', '角色达到5级', 'level_reach', 5, 500, 0);

SELECT '数据库初始化完成！' AS message;
