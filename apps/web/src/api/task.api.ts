import { apiClient } from './client';
import { Task, ApiResponse, TaskCategory } from '../types/api.types';

export const taskApi = {
  // 获取所有任务
  getList: (category?: TaskCategory) =>
    apiClient.get<ApiResponse<Task[]>>(`/tasks${category ? `?category=${category}` : ''}`),

  // 按分类获取任务
  getListByCategory: (category: TaskCategory) =>
    apiClient.get<ApiResponse<Task[]>>(`/tasks/${category}`),

  // 创建任务
  create: (data: Partial<Task>) =>
    apiClient.post<ApiResponse<Task>>('/tasks', data),

  // 更新任务
  update: (taskId: number, data: Partial<Task>) =>
    apiClient.put<ApiResponse<Task>>(`/tasks/${taskId}`, data),

  // 删除任务
  delete: (taskId: number) =>
    apiClient.delete<ApiResponse<void>>(`/tasks/${taskId}`),
};
