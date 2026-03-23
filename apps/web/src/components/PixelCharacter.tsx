import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// 颜色映射表
const COLOR_MAP: Record<number, string> = {
  0: 'transparent',      // 透明
  1: '#2c3e50',          // 黑色/轮廓
  2: '#f5d0c5',          // 肤色
  3: '#5d4037',          // 深棕色/头发
  4: '#8d6e63',          // 浅棕色
  5: '#3498db',          // 蓝色/稀有装备
  6: '#f39c12',          // 金色/传说装备
  7: '#e74c3c',          // 红色/眼睛
  8: '#95a5a6',          // 银色/金属
  9: '#34495e',          // 深蓝灰/盔甲
  10: '#c0392b',         // 深红/披风
  11: '#ecf0f1',         // 白色/高光
  12: '#27ae60',         // 绿色/史莱姆
  13: '#f1c40f',         // 黄色
  14: '#9b59b6',         // 紫色/史诗
  15: '#e67e22',         // 橙色
  16: '#1abc9c',         // 青色
  17: '#d35400',         // 深橙
  18: '#7f8c8d',         // 灰色
  19: '#2ecc71',         // 亮绿
};

interface Frame {
  name: string;
  duration: number;
  data: number[][];
}

interface PixelCharacterProps {
  frames: Frame[];
  isAttacking?: boolean;
  isTakingDamage?: boolean;
  scale?: number;
  colorOverrides?: Record<number, string>;
}

export const PixelCharacter: React.FC<PixelCharacterProps> = ({
  frames,
  isAttacking = false,
  isTakingDamage = false,
  scale = 4,
  colorOverrides = {},
}) => {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const pixelSize = scale;

  // 动画循环
  useEffect(() => {
    if (!frames || frames.length === 0) return;

    const currentFrame = frames[currentFrameIndex];
    const timer = setTimeout(() => {
      let nextIndex = currentFrameIndex + 1;

      // 攻击动画只播放一次然后回到待机
      if (isAttacking && currentFrame.name === 'attack' && nextIndex >= frames.length) {
        nextIndex = 0; // 回到待机帧
      } else {
        nextIndex = nextIndex % frames.length;
      }

      setCurrentFrameIndex(nextIndex);
    }, currentFrame?.duration || 200);

    return () => clearTimeout(timer);
  }, [currentFrameIndex, frames, isAttacking]);

  // 根据状态选择起始帧
  useEffect(() => {
    if (isAttacking) {
      // 找到攻击帧
      const attackIndex = frames.findIndex(f => f.name === 'attack');
      if (attackIndex !== -1) {
        setCurrentFrameIndex(attackIndex);
      }
    } else if (isTakingDamage) {
      // 找到受伤帧
      const hurtIndex = frames.findIndex(f => f.name === 'hurt');
      if (hurtIndex !== -1) {
        setCurrentFrameIndex(hurtIndex);
      }
    }
  }, [isAttacking, isTakingDamage, frames]);

  if (!frames || frames.length === 0) {
    return <div className="text-gray-500">No pixel data</div>;
  }

  const currentFrame = frames[currentFrameIndex];
  const frameData = currentFrame.data;
  const height = frameData.length;
  const width = frameData[0]?.length || 0;

  // 获取颜色
  const getColor = (value: number) => {
    if (value === 0) return 'transparent';
    return colorOverrides[value] || COLOR_MAP[value] || '#000';
  };

  return (
    <motion.div
      className="relative"
      style={{
        width: width * pixelSize,
        height: height * pixelSize,
        imageRendering: 'pixelated',
      }}
      animate={isTakingDamage ? {
        x: [-4, 4, -4, 4, 0],
        filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)'],
      } : isAttacking ? {
        x: [0, 8, 0],
      } : {
        y: [0, -2, 0],
      }}
      transition={{ duration: 0.2 }}
    >
      {/* 像素画布 */}
      <div
        className="relative overflow-hidden"
        style={{
          width: width * pixelSize,
          height: height * pixelSize,
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          borderRadius: '4px',
        }}
      >
        {frameData.map((row, y) =>
          row.map((value, x) => {
            if (value === 0) return null;
            return (
              <div
                key={`${x}-${y}`}
                className="absolute"
                style={{
                  width: pixelSize,
                  height: pixelSize,
                  left: x * pixelSize,
                  top: y * pixelSize,
                  backgroundColor: getColor(value),
                  imageRendering: 'pixelated',
                }}
              />
            );
          })
        )}
      </div>

      {/* 攻击特效 */}
      {isAttacking && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.6, 0], scale: [0.5, 1.2, 1.5] }}
          transition={{ duration: 0.3 }}
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
          }}
        />
      )}

      {/* 受伤特效 */}
      {isTakingDamage && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 0.3 }}
          style={{
            backgroundColor: 'rgba(231, 76, 60, 0.4)',
            mixBlendMode: 'overlay',
          }}
        />
      )}
    </motion.div>
  );
};
