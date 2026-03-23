import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroCharacter, BossCharacter } from './characters';
import { Button, Progress, message } from 'antd';
import { Sword, Shield, Zap, Heart } from 'lucide-react';
import { Boss, User, Equipment } from '@/types/api.types';

interface BattleSceneProps {
  boss: Boss | null;
  user: User;
  heroEquipment: Equipment[];
  isAttacking?: boolean;
  damage?: number | null;
  onGenerateBoss: () => void;
  onAttack: () => void;
}

interface DamageNumber {
  id: number;
  value: number;
  isCritical: boolean;
  position: 'left' | 'right';
}

export const BattleScene: React.FC<BattleSceneProps> = ({
  boss,
  user,
  heroEquipment,
  isAttacking,
  damage,
  onGenerateBoss,
  onAttack,
}) => {
  const [damageNumbers, setDamageNumbers] = useState<DamageNumber[]>([]);
  const [showHeroAttack, setShowHeroAttack] = useState(false);

  useEffect(() => {
    if (damage !== null && damage !== undefined && boss) {
      const newDamage: DamageNumber = {
        id: Date.now(),
        value: typeof damage === 'number' ? damage : 0,
        isCritical: false, // 简化处理，默认非暴击
        position: 'right',
      };
      setDamageNumbers(prev => [...prev, newDamage]);
      setShowHeroAttack(true);

      setTimeout(() => setShowHeroAttack(false), 600);
      setTimeout(() => {
        setDamageNumbers(prev => prev.filter(d => d.id !== newDamage.id));
      }, 1500);
    }
  }, [damage, boss]);

  // 计算装备属性
  const equippedItems = heroEquipment.filter(e => e.isEquipped);
  const stats = {
    attack: equippedItems.reduce((sum, e) => sum + (e.attackBonus || 0), 10),
    defense: equippedItems.reduce((sum, e) => sum + (e.defenseBonus || 0), 5),
    critRate: equippedItems.reduce((sum, e) => sum + (e.critRateBonus || 0), 0),
  };

  // 获取英雄装备状态
  const heroEquipState = {
    weapon: equippedItems.find(e => e.type === 'weapon')?.rarity,
    helmet: equippedItems.find(e => e.type === 'helmet')?.rarity,
    armor: equippedItems.find(e => e.type === 'armor')?.rarity,
    boots: equippedItems.find(e => e.type === 'boots')?.rarity,
  };

  // 获取Boss类型
  const getBossType = () => {
    if (!boss) return 'goblin';
    if (boss.difficulty >= 5) return 'demon';
    if (boss.difficulty >= 4) return 'dragon';
    if (boss.difficulty >= 3) return 'orc';
    return 'goblin';
  };

  const hpPercentage = boss ? (boss.currentHp / boss.totalHp) * 100 : 0;

  if (!boss) {
    return (
      <div className="battle-arena flex flex-col items-center justify-center p-8 min-h-[500px] relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-500 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="mb-6 relative z-10"
        >
          <div className="w-40 h-40 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
            <Sword size={64} className="text-white" />
          </div>
          <motion.div
            className="absolute -top-2 -right-2 text-4xl"
            animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨
          </motion.div>
        </motion.div>

        <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg relative z-10">
          暂无活跃挑战
        </h2>
        <p className="text-gray-400 mb-8 text-center max-w-md relative z-10">
          当前没有正在进行的Boss战斗。生成一个新的挑战，击败Boss获取丰厚奖励！
        </p>

        <Button
          type="primary"
          size="large"
          onClick={onGenerateBoss}
          className="game-btn-primary flex items-center gap-2 text-lg px-8 py-4 h-auto relative z-10"
        >
          <Sword size={20} />
          生成新的挑战
        </Button>
      </div>
    );
  }

  return (
    <div className="battle-arena p-6 min-h-[500px] relative">
      {/* 背景效果 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      {/* 战斗区域标题 */}
      <div className="flex justify-between items-center mb-4 relative z-10">
        <h2 className="game-title flex items-center gap-2">
          <Zap className="text-yellow-400" />
          战斗区域
        </h2>
        {boss.status === 'defeated' && (
          <Button
            type="primary"
            onClick={onGenerateBoss}
            className="game-btn-success flex items-center gap-2"
          >
            <Sword size={16} />
            下一个挑战
          </Button>
        )}
      </div>

      {/* 英雄属性显示 */}
      <div className="flex justify-center gap-4 mb-6 relative z-10">
        <div className="game-stat">
          <Sword size={16} className="text-red-400" />
          <span className="text-red-400">攻击 {stats.attack}</span>
        </div>
        <div className="game-stat">
          <Shield size={16} className="text-blue-400" />
          <span className="text-blue-400">防御 {stats.defense}</span>
        </div>
        <div className="game-stat">
          <Zap size={16} className="text-yellow-400" />
          <span className="text-yellow-400">暴击 {stats.critRate}%</span>
        </div>
      </div>

      {/* 战斗场景 */}
      <div className="relative flex justify-center items-end px-8 py-4 min-h-[280px]">
        {/* 左侧英雄 */}
        <div className="flex flex-col items-center z-10">
          <motion.div
            animate={showHeroAttack ? {
              x: [0, 30, 0],
              scale: [1, 1.1, 1],
            } : {}}
            transition={{ duration: 0.5 }}
          >
            <HeroCharacter
              isAttacking={showHeroAttack}
              equipment={heroEquipState}
            />
          </motion.div>
          <div className="text-center mt-2">
            <p className="font-bold text-blue-400 text-lg">{user.username}</p>
            <p className="text-sm text-gray-400">Lv.{user.level} 勇者</p>
          </div>
        </div>

        {/* VS标识 */}
        <motion.div
          className="mx-8 text-4xl font-bold text-gray-600"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          VS
        </motion.div>

        {/* 右侧Boss */}
        <div className="flex flex-col items-center z-10">
          <motion.div
            animate={damage !== null ? {
              x: [0, -20, 10, -5, 0],
              scale: [1, 0.95, 1],
            } : {}}
            transition={{ duration: 0.5 }}
          >
            <BossCharacter
              isTakingDamage={damage !== null}
              bossType={getBossType() as any}
              hpPercent={hpPercentage}
            />
          </motion.div>
          <div className="text-center mt-2">
            <p className={`font-bold text-lg ${boss.difficulty >= 5 ? 'text-purple-400' : boss.difficulty >= 4 ? 'text-red-400' : 'text-orange-400'}`}>
              {boss.name}
            </p>
            <p className="text-sm text-gray-400">
              Lv.{boss.difficulty} {boss.difficulty >= 5 && '★传说★'}
              {boss.difficulty === 4 && '☆史诗☆'}
            </p>
          </div>
        </div>

        {/* 伤害数字 */}
        <AnimatePresence>
          {damageNumbers.map((dmg) => (
            <motion.div
              key={dmg.id}
              initial={{ opacity: 1, y: 0, scale: 0.5 }}
              animate={{ opacity: 0, y: -80, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`absolute ${dmg.position === 'right' ? 'right-1/3' : 'left-1/3'} top-1/3 pointer-events-none z-20`}
            >
              <span className={`text-5xl font-bold ${dmg.isCritical ? 'text-yellow-400' : 'text-red-500'} drop-shadow-lg`}
                style={{
                  textShadow: dmg.isCritical ? '0 0 20px #f39c12, 0 0 40px #f39c12' : '2px 2px 4px rgba(0,0,0,0.8)',
                }}
              >
                {dmg.isCritical && '★ '}
                -{dmg.value}
                {dmg.isCritical && ' ★'}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* 攻击特效 */}
        {showHeroAttack && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
            transition={{ duration: 0.5 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <div className="w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-xl" />
          </motion.div>
        )}
      </div>

      {/* Boss血条 */}
      <div className="mt-6 relative z-10">
        <div className="flex justify-between mb-2">
          <span className="text-gray-400 text-sm flex items-center gap-2">
            <Heart size={14} className="text-red-500" />
            BOSS生命值
          </span>
          <span className="text-red-400 font-bold">
            {boss.currentHp} / {boss.totalHp} HP ({Math.round(hpPercentage)}%)
          </span>
        </div>
        <div className="game-hp-bar h-8">
          <motion.div
            className="game-hp-fill"
            initial={{ width: '100%' }}
            animate={{ width: `${hpPercentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              background: hpPercentage > 50
                ? 'linear-gradient(90deg, #e74c3c 0%, #c0392b 100%)'
                : hpPercentage > 25
                ? 'linear-gradient(90deg, #f39c12 0%, #e67e22 100%)'
                : 'linear-gradient(90deg, #9b59b6 0%, #8e44ad 100%)',
            }}
          />
        </div>

        {/* 奖励预览 */}
        {boss.status !== 'defeated' && (
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <span className="flex items-center gap-1 text-yellow-400">
              <Zap size={14} />
              击败奖励: {boss.rewardExp} EXP
            </span>
            <span className="flex items-center gap-1 text-yellow-600">
              🪙 {boss.rewardCoins} 金币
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
