import React from 'react';
import { Modal, Button } from 'antd';
import { motion } from 'framer-motion';
import { Trophy, Zap, Star } from 'lucide-react';

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  previousLevel: number;
  newLevel: number;
  remainingExp: number;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen,
  onClose,
  previousLevel,
  newLevel,
  remainingExp,
}) => {
  return (
    <Modal
      open={isOpen}
      footer={null}
      closable={false}
      centered
      width={400}
      className="game-modal"
      styles={{ body: {
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        borderRadius: '12px',
        padding: '32px',
        textAlign: 'center',
      } }}
    >
      {/* 闪光效果背景 */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 1, repeat: 2 }}
        style={{
          background: 'radial-gradient(circle, rgba(255,215,0,0.3) 0%, transparent 70%)',
        }}
      />

      {/* 升级图标动画 */}
      <motion.div
        className="mb-6"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 0.8 }}
      >
        <div className="relative inline-block">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
          >
            <Star size={80} className="text-yellow-400 opacity-30" />
          </motion.div>
          <Trophy size={64} className="text-yellow-400 relative z-10" />
        </div>
      </motion.div>

      {/* 升级标题 */}
      <motion.h2
        className="text-3xl font-bold text-yellow-400 mb-2"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        恭喜升级！
      </motion.h2>

      {/* 等级变化 */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="text-gray-400">
          <div className="text-sm">之前</div>
          <div className="text-2xl font-bold">Lv.{previousLevel}</div>
        </div>
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 0.5, repeat: 2 }}
        >
          <Zap size={32} className="text-yellow-400" />
        </motion.div>
        <div className="text-yellow-400">
          <div className="text-sm">现在</div>
          <div className="text-3xl font-bold">Lv.{newLevel}</div>
        </div>
      </motion.div>

      {/* 属性提升提示 */}
      <motion.div
        className="bg-gray-800 rounded-lg p-4 mb-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="text-gray-300 text-sm mb-2">属性提升</div>
        <div className="flex justify-around text-sm">
          <div className="text-green-400">+10 攻击力</div>
          <div className="text-blue-400">+5 防御力</div>
          <div className="text-red-400">+20 生命值</div>
        </div>
      </motion.div>

      {/* 剩余经验 */}
      <motion.div
        className="text-gray-400 text-sm mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        剩余经验值: <span className="text-yellow-400 font-bold">{remainingExp} EXP</span>
      </motion.div>

      {/* 确认按钮 */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Button
          type="primary"
          size="large"
          onClick={onClose}
          className="game-btn-primary w-full"
        >
          太棒了！继续冒险！
        </Button>
      </motion.div>
    </Modal>
  );
};
