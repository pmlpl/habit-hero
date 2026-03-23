import React from 'react';
import { motion } from 'framer-motion';

// 128x128 元气骑士风格英雄像素数据
// 每个数字代表一种颜色
const HERO_PIXELS: number[][] = [
  // 简化的64x64像素英雄，使用CSS放大到128x128
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
];

// 颜色映射
const COLORS: Record<number, string> = {
  0: 'transparent',
  1: '#1a1a2e',
  2: '#f5d0c5',
  3: '#5d4037',
  4: '#8d6e63',
  5: '#3498db',
  6: '#f39c12',
  7: '#e74c3c',
  8: '#bdc3c7',
  9: '#34495e',
  10: '#c0392b',
  11: '#ecf0f1',
  12: '#27ae60',
  13: '#f1c40f',
  14: '#9b59b6',
  15: '#e67e22',
};

interface PixelHeroProps {
  isAttacking?: boolean;
}

export const PixelHero: React.FC<PixelHeroProps> = ({ isAttacking = false }) => {
  const scale = 2; // 64x64 * 2 = 128x128

  return (
    <motion.div
      className="relative"
      style={{
        width: 64 * scale,
        height: 64 * scale,
        imageRendering: 'pixelated',
      }}
      animate={isAttacking ? {
        x: [0, 15, 0],
        rotate: [0, -5, 0],
      } : {
        y: [0, -2, 0],
      }}
      transition={{ duration: isAttacking ? 0.3 : 2, repeat: isAttacking ? 0 : Infinity }}
    >
      <svg
        viewBox="0 0 64 64"
        width={64 * scale}
        height={64 * scale}
        style={{ imageRendering: 'pixelated' }}
      >
        {/* 头盔 */}
        <rect x="20" y="8" width="24" height="4" fill="#34495e" />
        <rect x="16" y="12" width="32" height="8" fill="#5d6d7e" />
        <rect x="18" y="14" width="4" height="4" fill="#3498db" />
        <rect x="42" y="14" width="4" height="4" fill="#3498db" />

        {/* 金色装饰 */}
        <rect x="30" y="10" width="4" height="2" fill="#f39c12" />
        <rect x="28" y="12" width="8" height="2" fill="#f1c40f" />

        {/* 脸 */}
        <rect x="22" y="20" width="20" height="12" fill="#f5d0c5" />

        {/* 眼睛 */}
        <rect x="26" y="24" width="4" height="4" fill="#2c3e50" />
        <rect x="36" y="24" width="4" height="4" fill="#2c3e50" />

        {/* 嘴巴 */}
        <rect x="28" y="30" width="10" height="2" fill="#c0392b" />

        {/* 头发 */}
        <rect x="18" y="18" width="4" height="8" fill="#5d4037" />
        <rect x="42" y="18" width="4" height="8" fill="#5d4037" />

        {/* 身体盔甲 */}
        <rect x="18" y="32" width="28" height="16" fill="#c0392b" />
        <rect x="20" y="34" width="24" height="12" fill="#e74c3c" />

        {/* 盔甲金色装饰 */}
        <rect x="30" y="36" width="4" height="8" fill="#f39c12" />
        <rect x="28" y="38" width="8" height="4" fill="#f1c40f" />

        {/* 手臂 */}
        <rect x="10" y="34" width="8" height="16" fill="#f5d0c5" />
        <rect x="46" y="34" width="8" height="16" fill="#f5d0c5" />

        {/* 金色护腕 */}
        <rect x="10" y="44" width="8" height="4" fill="#f39c12" />
        <rect x="46" y="44" width="8" height="4" fill="#f39c12" />

        {/* 武器 - 剑 */}
        <rect x="54" y="20" width="4" height="24" fill="#bdc3c7" />
        <rect x="52" y="18" width="8" height="4" fill="#f39c12" />
        <rect x="55" y="14" width="2" height="6" fill="#ecf0f1" />

        {/* 披风 */}
        <rect x="14" y="32" width="4" height="20" fill="#922b21" />
        <rect x="46" y="32" width="4" height="20" fill="#922b21" />

        {/* 腿 */}
        <rect x="22" y="48" width="8" height="12" fill="#34495e" />
        <rect x="34" y="48" width="8" height="12" fill="#34495e" />

        {/* 靴子 */}
        <rect x="20" y="56" width="12" height="6" fill="#5d4037" />
        <rect x="32" y="56" width="12" height="6" fill="#5d4037" />
      </svg>

      {/* 攻击特效 */}
      {isAttacking && (
        <motion.div
          className="absolute pointer-events-none"
          style={{ right: -20, top: '30%' }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 1.5] }}
          transition={{ duration: 0.3 }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40">
            <motion.path
              d="M 5 20 L 35 5 L 25 20 L 35 35 Z"
              fill="#f39c12"
              stroke="#fff"
              strokeWidth="2"
            />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
};
