import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Progress, Button } from 'antd';
import { Sword, Shield, Zap, Trophy } from 'lucide-react';
import { Boss, User } from '@/types/api.types';
import { HeroCharacter } from './characters/HeroCharacter';
import { BossCharacter } from './characters/BossCharacter';

interface BattleArenaProps {
  boss: Boss | null;
  user: User;
  isAttacking: boolean;
  damage: number | null;
  onGenerateBoss: () => void;
}

export const BattleArena: React.FC<BattleArenaProps> = ({
  boss,
  user,
  isAttacking,
  damage,
  onGenerateBoss,
}) => {
  const [showDamage, setShowDamage] = useState(false);

  useEffect(() => {
    if (damage !== null) {
      setShowDamage(true);
      const timer = setTimeout(() => setShowDamage(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [damage]);

  const hpPercentage = boss ? (boss.currentHp / boss.totalHp) * 100 : 0;

  // 获取Boss名称颜色
  const getBossNameColor = () => {
    if (!boss) return 'text-gray-400';
    if (boss.difficulty >= 5) return 'text-purple-400';
    if (boss.difficulty >= 4) return 'text-red-400';
    if (boss.difficulty >= 3) return 'text-orange-400';
    return 'text-blue-400';
  };

  if (!boss) {
    return (
      <div className="battle-arena flex flex-col items-center justify-center p-8 min-h-[350px]">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="text-8xl mb-6"
        >
          🏆
        </motion.div>
        <h2 className="game-title text-2xl mb-4">暂无活跃挑战</h2>
        <p className="text-gray-400 mb-6 text-center max-w-md">
          当前没有正在进行的Boss战斗。生成一个新的挑战，击败Boss获取丰厚奖励！
        </p>
        <Button
          type="primary"
          size="large"
          onClick={onGenerateBoss}
          className="game-btn-primary flex items-center gap-2"
        >
          <Trophy size={20} />
          生成新的挑战
        </Button>
      </div>
    );
  }

  return (
    <div className="battle-arena p-6">
      {/* 战斗区域标题 */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="game-title">战斗区域</h2>
        {boss.status === 'defeated' && (
          <Button
            type="primary"
            onClick={onGenerateBoss}
            className="game-btn-success flex items-center gap-2"
          >
            <Trophy size={16} />
            下一个挑战
          </Button>
        )}
      </div>

      {/* 战斗场景 - 关键：使用 items-end 让角色底部对齐 */}
      <div className="relative flex justify-between items-end px-8 py-4 min-h-[200px]">
        {/* 玩家角色 */}
        <div className="flex flex-col items-center">
          <HeroCharacter
            isAttacking={isAttacking}
          />
          <div className="text-center mt-2">
            <p className="font-bold text-blue-400">{user.username}</p>
            <p className="text-sm text-gray-400">Lv.{user.level}</p>
          </div>
          {/* 玩家属性 */}
          <div className="flex gap-2 mt-2">
            <span className="flex items-center gap-1 text-xs text-red-400">
              <Sword size={12} /> 攻击
            </span>
            <span className="flex items-center gap-1 text-xs text-blue-400">
              <Shield size={12} /> 防御
            </span>
          </div>
        </div>

        {/* 战斗效果区域 */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <AnimatePresence>
            {showDamage && damage !== null && (
              <motion.div
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 0, y: -60, scale: 1.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="damage-number"
              >
                -{damage}
              </motion.div>
            )}
          </AnimatePresence>

          {isAttacking && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
              transition={{ duration: 0.5 }}
              className="absolute"
            >
              <Zap size={48} className="text-yellow-400" />
            </motion.div>
          )}
        </div>

        {/* Boss角色 */}
        <div className={`flex flex-col items-center ${boss.status === 'defeated' ? 'opacity-50 grayscale' : ''}`}>
          <BossCharacter
            isTakingDamage={isAttacking}
            bossType={boss.type as any}
            hpPercent={hpPercentage}
          />
          <div className="text-center mt-2">
            <p className={`font-bold ${getBossNameColor()}`}>{boss.name}</p>
            <p className="text-sm text-gray-400">
              Lv.{boss.difficulty} {' '}
              {boss.difficulty >= 5 && '★传说★'}
              {boss.difficulty === 4 && '☆史诗☆'}
            </p>
          </div>
        </div>
      </div>

      {/* Boss血条 */}
      <div className="mt-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-400 text-sm">BOSS生命值</span>
          <span className="text-red-400 font-bold">
            {boss.currentHp} / {boss.totalHp} HP
          </span>
        </div>
        <div className="game-hp-bar">
          <motion.div
            className="game-hp-fill"
            initial={{ width: '100%' }}
            animate={{ width: `${hpPercentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>

        {/* 奖励预览 */}
        {boss.status !== 'defeated' && (
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <span className="flex items-center gap-1 text-yellow-400">
              <Trophy size={14} />
              击败奖励: {boss.rewardExp} EXP
            </span>
            <span className="flex items-center gap-1 text-yellow-600">
              💰 {boss.rewardCoins} 金币
            </span>
          </div>
        )}

        {boss.status === 'defeated' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-4"
          >
            <span className="text-yellow-400 text-xl font-bold">
              🎉 BOSS已被击败！获得 {boss.rewardExp} EXP 和 {boss.rewardCoins} 金币！
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
};
