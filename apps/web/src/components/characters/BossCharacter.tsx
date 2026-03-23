import React from 'react';
import { motion } from 'framer-motion';

interface BossCharacterProps {
  isTakingDamage?: boolean;
  bossType?: 'slime' | 'goblin' | 'orc' | 'dragon' | 'demon';
  hpPercent?: number;
}

export const BossCharacter: React.FC<BossCharacterProps> = ({
  isTakingDamage = false,
  bossType = 'goblin',
  hpPercent = 100,
}) => {
  const scale = 2; // 64x64 base scaled to 128x128

  // Get color based on HP and boss type
  const getBodyColor = () => {
    if (hpPercent > 50) {
      return bossType === 'slime' ? '#27ae60' :
             bossType === 'goblin' ? '#229954' :
             bossType === 'orc' ? '#27ae60' :
             bossType === 'dragon' ? '#c0392b' :
             '#9b59b6'; // demon
    } else if (hpPercent > 25) {
      return bossType === 'slime' ? '#f39c12' :
             bossType === 'goblin' ? '#d68910' :
             bossType === 'orc' ? '#e67e22' :
             bossType === 'dragon' ? '#922b21' :
             '#8e44ad';
    } else {
      return bossType === 'slime' ? '#e74c3c' :
             bossType === 'goblin' ? '#a93226' :
             bossType === 'orc' ? '#c0392b' :
             bossType === 'dragon' ? '#6c3483' :
             '#2c3e50';
    }
  };

  const bodyColor = getBodyColor();
  const bellyColor = hpPercent > 50 ? '#58d68d' : hpPercent > 25 ? '#f7dc6f' : '#f1948a';

  return (
    <motion.div
      className="relative"
      style={{
        width: 64 * scale,
        height: 64 * scale,
        imageRendering: 'pixelated',
      }}
      animate={isTakingDamage ? {
        x: [-8, 8, -8, 8, 0],
        filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'],
      } : {
        y: [0, -4, 0],
      }}
      transition={{ duration: isTakingDamage ? 0.3 : 2.5, repeat: isTakingDamage ? 0 : Infinity }}
    >
      <svg
        viewBox="0 0 64 64"
        width={64 * scale}
        height={64 * scale}
        style={{ imageRendering: 'pixelated' }}
      >
        {/* Boss Body - Large and imposing */}
        <rect x="12" y="20" width="40" height="32" fill={bodyColor} />
        <rect x="14" y="22" width="36" height="28" fill={bellyColor} />

        {/* Boss Head */}
        <rect x="16" y="8" width="32" height="16" fill={bodyColor} />
        <rect x="18" y="10" width="28" height="12" fill="#2c3e50" />

        {/* Angry Eyes */}
        <rect x="22" y="14" width="6" height="4" fill="#e74c3c" />
        <rect x="36" y="14" width="6" height="4" fill="#e74c3c" />

        {/* Eye pupils */}
        <rect x="24" y="15" width="2" height="2" fill="#000" />
        <rect x="38" y="15" width="2" height="2" fill="#000" />

        {/* Horns based on type */}
        {bossType === 'dragon' && (
          <>
            <rect x="14" y="4" width="4" height="8" fill="#f39c12" />
            <rect x="46" y="4" width="4" height="8" fill="#f39c12" />
          </>
        )}
        {bossType === 'demon' && (
          <>
            <rect x="12" y="2" width="6" height="10" fill="#2c3e50" />
            <rect x="46" y="2" width="6" height="10" fill="#2c3e50" />
          </>
        )}

        {/* Mouth with fangs */}
        <rect x="24" y="22" width="16" height="4" fill="#1a1a2e" />
        <rect x="26" y="24" width="2" height="4" fill="#ecf0f1" />
        <rect x="36" y="24" width="2" height="4" fill="#ecf0f1" />

        {/* Arms with claws */}
        <rect x="4" y="28" width="8" height="16" fill={bodyColor} />
        <rect x="52" y="28" width="8" height="16" fill={bodyColor} />

        {/* Claws */}
        <rect x="2" y="40" width="2" height="6" fill="#1a1a2e" />
        <rect x="6" y="42" width="2" height="4" fill="#1a1a2e" />
        <rect x="56" y="40" width="2" height="6" fill="#1a1a2e" />
        <rect x="60" y="42" width="2" height="4" fill="#1a1a2e" />

        {/* Spikes on back for dragon */}
        {bossType === 'dragon' && (
          <>
            <rect x="8" y="24" width="4" height="6" fill="#f39c12" />
            <rect x="6" y="32" width="4" height="6" fill="#f39c12" />
            <rect x="8" y="40" width="4" height="6" fill="#f39c12" />
          </>
        )}

        {/* Legs */}
        <rect x="18" y="52" width="10" height="10" fill={bodyColor} />
        <rect x="36" y="52" width="10" height="10" fill={bodyColor} />

        {/* Feet with claws */}
        <rect x="16" y="58" width="14" height="6" fill="#1a1a2e" />
        <rect x="34" y="58" width="14" height="6" fill="#1a1a2e" />

        {/* Tail for some types */}
        {(bossType === 'dragon' || bossType === 'demon') && (
          <>
            <rect x="4" y="48" width="8" height="8" fill={bodyColor} />
            <rect x="0" y="52" width="6" height="6" fill={bodyColor} />
          </>
        )}

        {/* Weakness indicator when low HP */}
        {hpPercent <= 25 && (
          <>
            <rect x="16" y="6" width="4" height="2" fill="#e74c3c" />
            <rect x="44" y="6" width="4" height="2" fill="#e74c3c" />
          </>
        )}
      </svg>

      {/* Damage effect */}
      {isTakingDamage && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 0.2 }}
          style={{
            background: 'radial-gradient(circle, rgba(231, 76, 60, 0.5) 0%, transparent 70%)',
            mixBlendMode: 'overlay',
          }}
        />
      )}
    </motion.div>
  );
};
