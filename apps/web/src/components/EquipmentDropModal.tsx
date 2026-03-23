import React, { useEffect } from 'react';
import { Modal, Button } from 'antd';
import { motion, AnimatePresence } from 'framer-motion';
import { Equipment } from '@/types/api.types';

interface Props {
  equipment: Equipment | null;
  visible: boolean;
  onClose: () => void;
  onEquip: () => void;
}

const rarityColors = {
  common: '#9ca3af',
  rare: '#3b82f6',
  epic: '#a855f7',
  legendary: '#f97316',
};

const rarityNames = {
  common: '普通',
  rare: '稀有',
  epic: '史诗',
  legendary: '传说',
};

export const EquipmentDropModal: React.FC<Props> = ({
  equipment,
  visible,
  onClose,
  onEquip,
}) => {
  if (!equipment) return null;

  return (
    <Modal
      open={visible}
      footer={null}
      closable={false}
      centered
      width={400}
      styles={{ body: { background: '#1f2937', padding: '24px' } }}
    >
      <AnimatePresence>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">🎉 装备掉落！</h2>

          <motion.div
            animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: 2 }}
            className="my-6"
          >
            <div
              className="w-24 h-24 mx-auto rounded-lg flex items-center justify-center text-4xl"
              style={{
                backgroundColor: rarityColors[equipment.rarity],
                boxShadow: `0 0 20px ${rarityColors[equipment.rarity]}`,
              }}
            >
              ⚔️
            </div>
          </motion.div>

          <h3
            className="text-xl font-bold mb-1"
            style={{ color: rarityColors[equipment.rarity] }}
          >
            {equipment.name}
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            {rarityNames[equipment.rarity]} ·{' '}
            {equipment.type === 'weapon' && '武器'}
            {equipment.type === 'helmet' && '头盔'}
            {equipment.type === 'armor' && '护甲'}
            {equipment.type === 'boots' && '鞋子'}
            {equipment.type === 'accessory' && '饰品'}
          </p>

          <div className="bg-gray-800 rounded-lg p-4 mb-6 text-left space-y-2">
            {equipment.attackBonus > 0 && (
              <div className="text-red-400">攻击 +{equipment.attackBonus}</div>
            )}
            {equipment.defenseBonus > 0 && (
              <div className="text-blue-400">
                防御 +{equipment.defenseBonus}
              </div>
            )}
            {equipment.hpBonus > 0 && (
              <div className="text-green-400">生命 +{equipment.hpBonus}</div>
            )}
            {equipment.critRateBonus > 0 && (
              <div className="text-yellow-400">
                暴击 +{equipment.critRateBonus}%
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button onClick={onClose} className="flex-1">
              放入背包
            </Button>
            <Button
              type="primary"
              onClick={onEquip}
              className="flex-1 bg-blue-600"
            >
              立即装备
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </Modal>
  );
};
