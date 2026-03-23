import { apiClient } from './client';
import { Equipment, ApiResponse } from '../types/api.types';

export const equipmentApi = {
  // 获取用户装备列表
  getList: () =>
    apiClient.get<ApiResponse<Equipment[]>>('/equipments'),

  // 装备装备
  equip: (equipmentId: number) =>
    apiClient.post<ApiResponse<void>>(`/equipments/${equipmentId}/equip`),

  // 卸下装备
  unequip: (equipmentId: number) =>
    apiClient.post<ApiResponse<void>>(`/equipments/${equipmentId}/unequip`),

  // 购买装备
  buy: (equipmentData: Partial<Equipment>) =>
    apiClient.post<ApiResponse<Equipment>>('/equipments/buy', equipmentData),

  // 出售装备
  sell: (equipmentId: number) =>
    apiClient.post<ApiResponse<void>>(`/equipments/${equipmentId}/sell`),
};
