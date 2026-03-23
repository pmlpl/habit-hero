// 用户相关
export interface User {
  id: number;
  email: string;
  username: string;
  avatarUrl?: string;
  level: number;
  exp: number;
  coins: number;
  streakDays: number;
  totalTasksCompleted: number;
  hp: number;
  maxHp: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  username: string;
}

// Boss相关
export interface Boss {
  id: number;
  name: string;
  description?: string;
  type: 'daily' | 'weekly' | 'monthly' | 'event';
  totalHp: number;
  currentHp: number;
  difficulty: number;
  status: 'alive' | 'defeated' | 'escaped';
  rewardExp: number;
  rewardCoins: number;
  deadline?: string;
  createdAt: string;
}

// 任务相关
type TaskDifficulty = 1 | 2 | 3 | 4 | 5;
type TaskCategory = 'main' | 'daily' | 'weekly' | 'side';

export interface Task {
  id: number;
  title: string;
  description?: string;
  difficulty: TaskDifficulty;
  category: TaskCategory;
  status: 'pending' | 'in_progress' | 'completed' | 'give_up';
  damage?: number;
  dueDate?: string;
  completedAt?: string;
  bossId?: number;
  createdAt: string;
}

// 装备相关
export interface Equipment {
  id: number;
  name: string;
  type: 'weapon' | 'helmet' | 'armor' | 'boots' | 'accessory';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  attackBonus: number;
  defenseBonus: number;
  hpBonus: number;
  critRateBonus: number;
  specialEffect?: {
    type: 'damage_boost' | 'exp_boost' | 'coin_boost';
    value: number;
    description: string;
  };
  iconUrl?: string;
  requiredLevel: number;
  isEquipped: boolean;
  acquiredAt: string;
}

// API响应
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface AttackResult {
  damage: number;
  isCritical: boolean;
  remainingHp: number;
  defeated?: boolean;
  rewards?: {
    exp: number;
    coins: number;
  };
  droppedEquipment?: Equipment; // 装备掉落
}
