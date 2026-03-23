import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Boss } from '../types/api.types';

interface BossState {
  currentBoss: Boss | null;
  isLoading: boolean;
  setCurrentBoss: (boss: Boss | null) => void;
  updateBossHp: (hp: number) => void;
  defeatBoss: () => void;
}

// 创建并导出useBossStore
export const useBossStore = create<BossState>()(
  persist(
    (set) => ({
      currentBoss: null,
      isLoading: false,
      setCurrentBoss: (boss) => set({ currentBoss: boss }),
      updateBossHp: (hp) => 
        set((state) => ({
          currentBoss: state.currentBoss 
            ? { ...state.currentBoss, currentHp: hp }
            : null
        })),
      defeatBoss: () =>
        set((state) => ({
          currentBoss: state.currentBoss
            ? { ...state.currentBoss, status: 'defeated' }
            : null
        })),
    }),
    {
      name: 'boss-storage',
    }
  )
);

// 简单的日志输出，帮助调试
console.log('useBossStore已创建:', useBossStore);