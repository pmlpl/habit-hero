import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// 扩展的颜色映射表 - 元气骑士风格
const COLOR_MAP: Record<number, string> = {
  0: 'transparent',
  1: '#1a1a2e', // 深黑蓝 - 轮廓
  2: '#f5d0c5', // 肤色
  3: '#5d4037', // 深棕 - 头发/皮革
  4: '#8d6e63', // 浅棕
  5: '#3498db', // 蓝 - 稀有
  6: '#f39c12', // 金 - 传说
  7: '#e74c3c', // 红 - 眼睛/披风
  8: '#bdc3c7', // 银 - 金属
  9: '#34495e', // 深蓝灰 - 盔甲阴影
  10: '#c0392b', // 深红 - 披风阴影
  11: '#ecf0f1', // 白 - 高光
  12: '#27ae60', // 绿 - 史莱姆
  13: '#f1c40f', // 黄
  14: '#9b59b6', // 紫 - 史诗
  15: '#e67e22', // 橙
  16: '#1abc9c', // 青
  17: '#d35400', // 深橙
  18: '#7f8c8d', // 灰
  19: '#2ecc71', // 亮绿
  20: '#e74c3c', // 鲜红
  21: '#c0392b', // 深红
  22: '#f39c12', // 金黄
  23: '#d68910', // 暗金
  24: '#2980b9', // 深蓝
  25: '#8e44ad', // 深紫
  26: '#27ae60', // 草绿
  27: '#16a085', // 深青
  28: '#2c3e50', // 墨蓝
  29: '#95a5a6', // 浅灰
  30: '#e67e22', // 亮橙
  31: '#d35400', // 暗橙
};

interface Frame {
  name: string;
  duration: number;
  data: number[][];
}

interface PixelRendererProps {
  frames: Frame[];
  isAttacking?: boolean;
  isTakingDamage?: boolean;
  scale?: number;
  colorOverrides?: Record<number, string>;
  className?: string;
}

export const PixelRenderer: React.FC<PixelRendererProps> = ({
  frames,
  isAttacking = false,
  isTakingDamage = false,
  scale = 3,
  colorOverrides = {},
  className = '',
}) => {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPlayingAttack, setIsPlayingAttack] = useState(false);
  const pixelSize = scale;

  // 处理攻击动画触发
  useEffect(() => {
    if (isAttacking && !isPlayingAttack) {
      setIsPlayingAttack(true);
      const attackIndex = frames.findIndex(f => f.name === 'attack');
      if (attackIndex !== -1) {
        setCurrentFrameIndex(attackIndex);
      }
    }
  }, [isAttacking, frames, isPlayingAttack]);

  // 动画循环
  useEffect(() => {
    if (!frames || frames.length === 0) return;

    const currentFrame = frames[currentFrameIndex];
    const timer = setTimeout(() => {
      let nextIndex = currentFrameIndex + 1;

      // 攻击动画只播放一次然后回到待机
      if (isPlayingAttack) {
        const attackEndIndex = frames.findIndex(f => f.name === 'attack_end') ||
                               frames.findIndex(f => f.name === 'attack') + 1;
        if (currentFrameIndex >= attackEndIndex - 1 || nextIndex >= frames.length) {
          nextIndex = 0;
          setIsPlayingAttack(false);
        }
      } else {
        nextIndex = nextIndex % frames.length;
      }

      setCurrentFrameIndex(nextIndex);
    }, currentFrame?.duration || 200);

    return () => clearTimeout(timer);
  }, [currentFrameIndex, frames, isPlayingAttack]);

  // 受伤状态
  useEffect(() => {
    if (isTakingDamage) {
      const hurtIndex = frames.findIndex(f => f.name === 'hurt');
      if (hurtIndex !== -1) {
        setCurrentFrameIndex(hurtIndex);
      }
    }
  }, [isTakingDamage, frames]);

  if (!frames || frames.length === 0) {
    return <div className="text-gray-500">No pixel data</div>;
  }

  const currentFrame = frames[currentFrameIndex];
  const frameData = currentFrame.data;
  const height = frameData.length;
  const width = frameData[0]?.length || 0;

  const getColor = (value: number) => {
    if (value === 0) return 'transparent';
    return colorOverrides[value] || COLOR_MAP[value] || '#000';
  };

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      style={{
        width: width * pixelSize,
        height: height * pixelSize,
      }}
      animate={isTakingDamage ? {
        x: [-6, 6, -6, 6, 0],
        filter: ['brightness(1)', 'brightness(1.5) hue-rotate(-30deg)', 'brightness(1)'],
      } : isPlayingAttack ? {
        x: [0, 15, 0],
      } : {
        y: [0, -3, 0],
      }}
      transition={{ duration: 0.3 }}
    >
      {/* 像素画布 */}
      <div
        className="relative overflow-hidden"
        style={{
          width: width * pixelSize,
          height: height * pixelSize,
          imageRendering: 'pixelated',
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
                  boxShadow: value === 11 ? `0 0 ${pixelSize}px ${getColor(value)}` : 'none',
                }}
              />
            );
          })
        )}
      </div>

      {/* 攻击特效 */}
      {isPlayingAttack && (
        <motion.div
          className="absolute pointer-events-none"
          style={{
            right: -20,
            top: '30%',
            width: 60,
            height: 60,
          }}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 1, 0], scale: [0.3, 1.2, 1.5] }}
          transition={{ duration: 0.3 }}
        >
          <svg viewBox="0 0 60 60" className="w-full h-full">
            <motion.path
              d="M 10 30 L 50 10 L 40 30 L 50 50 Z"
              fill="#f39c12"
              stroke="#fff"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.2 }}
            />
          </svg>
        </motion.div>
      )}

      {/* 受伤特效 */}
      {isTakingDamage && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 0.2 }}
          style={{
            background: 'radial-gradient(circle, rgba(231, 76, 60, 0.6) 0%, transparent 70%)',
            mixBlendMode: 'overlay',
          }}
        />
      )}
    </motion.div>
  );
};
