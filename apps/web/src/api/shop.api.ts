import { apiClient } from './client';
import { ApiResponse } from '../types/api.types';

export const shopApi = {
  // 购买血瓶
  buyHealthPotion: (type: 'small' | 'medium' | 'large') =>
    apiClient.post<ApiResponse<{ healAmount: number; remainingCoins: number }>>('/shop/health-potion', { type }),

  // 获取商店物品列表
  getItems: () =>
    apiClient.get<ApiResponse<Array<{
      id: string;
      name: string;
      type: string;
      price: number;
      description: string;
      effect: string;
    }>>>('/shop/items'),
};
