import { apiClient } from './client';
import { Boss, ApiResponse, AttackResult, Equipment } from '../types/api.types';

export const bossApi = {
  // 获取当前Boss
  getCurrentBoss: () =>
    apiClient.get<ApiResponse<Boss>>('/bosses/current'),

  // 生成新Boss
  generateBoss: () =>
    apiClient.post<ApiResponse<Boss>>('/bosses/generate'),

  // 攻击Boss（完成任务）
  attack: (bossId: string, taskId: string) =>
    apiClient.post<ApiResponse<AttackResult>>(`/bosses/${bossId}/attack`, { taskId }),

  // 获取Boss历史记录
  getHistory: () =>
    apiClient.get<ApiResponse<Boss[]>>('/bosses/history'),

  // 放弃Boss
  abandon: (bossId: number) =>
    apiClient.post<ApiResponse<void>>(`/bosses/${bossId}/abandon`),

  // 装备掉落装备
  equipEquipment: (equipmentId: number) =>
    apiClient.post<ApiResponse<void>>(`/equipments/${equipmentId}/equip`),
};
