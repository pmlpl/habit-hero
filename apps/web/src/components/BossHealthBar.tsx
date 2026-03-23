import React from 'react';
import { motion } from 'framer-motion';
import { Boss } from '../../types/api.types';

interface Props {
  boss: Boss;
}

export const BossHealthBar: React.FC<Props> = ({ boss }) => {
  const percentage = (boss.currentHp / boss.totalHp) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-gray-900 rounded-lg shadow-2xl border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-red-500">{boss.name}</h2>
        <span className="px-3 py-1 bg-red-600 text-white rounded-full text-sm">
          Lv.{boss.difficulty}
        </span>
      </div>

      <div className="relative h-8 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="absolute h-full"
          initial={{ width: '100%' }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            background: `linear-gradient(90deg, 
              rgba(239, 68, 68, 1) ${Math.max(0, percentage - 20)}%, 
              rgba(248, 113, 113, 1) ${percentage}%, 
              rgba(254, 202, 202, 0.2) 100%)`
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-shadow">
            {boss.currentHp} / {boss.totalHp} HP
          </span>
        </div>
      </div>

      {boss.status === 'defeated' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center text-yellow-400 text-xl font-bold"
        >
          🎉 BOSS已被击败！
        </motion.div>
      )}
    </div>
  );
};