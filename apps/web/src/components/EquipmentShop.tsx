import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, message, Empty, Spin, Badge, Tabs } from 'antd';
import { ShoppingCart, Sword, Shield, Sparkles, Zap, Heart } from 'lucide-react';
import { equipmentApi } from '@/api/equipment.api';
import { shopApi } from '@/api/shop.api';
import { Equipment, EquipmentType } from '@/types/api.types';

interface EquipmentShopProps {
  userCoins: number;
  userLevel: number;
  userHp?: number;
  userMaxHp?: number;
}

const equipmentTemplates = [
  {
    name: '新手短剑',
    type: 'weapon' as EquipmentType,
    rarity: 'common',
    price: 100,
    requiredLevel: 1,
    attackBonus: 10,
    description: '一把普通的短剑，适合新手使用',
  },
  {
    name: '精钢长剑',
    type: 'weapon' as EquipmentType,
    rarity: 'rare',
    price: 500,
    requiredLevel: 5,
    attackBonus: 25,
    description: '由精钢打造的长剑，锋利无比',
  },
  {
    name: '魔法之刃',
    type: 'weapon' as EquipmentType,
    rarity: 'epic',
    price: 2000,
    requiredLevel: 10,
    attackBonus: 50,
    critRateBonus: 5,
    description: '蕴含魔法力量的神秘武器',
  },
  {
    name: '传说之剑',
    type: 'weapon' as EquipmentType,
    rarity: 'legendary',
    price: 10000,
    requiredLevel: 20,
    attackBonus: 100,
    critRateBonus: 15,
    description: '传说中的神剑，只有真正的英雄才能驾驭',
  },
  {
    name: '布质护甲',
    type: 'armor' as EquipmentType,
    rarity: 'common',
    price: 80,
    requiredLevel: 1,
    defenseBonus: 5,
    hpBonus: 20,
    description: '基础的防护装备',
  },
  {
    name: '皮甲',
    type: 'armor' as EquipmentType,
    rarity: 'rare',
    price: 400,
    requiredLevel: 5,
    defenseBonus: 15,
    hpBonus: 50,
    description: '结实的皮革护甲',
  },
  {
    name: '骑士铠甲',
    type: 'armor' as EquipmentType,
    rarity: 'epic',
    price: 1800,
    requiredLevel: 10,
    defenseBonus: 35,
    hpBonus: 100,
    description: '骑士团的制式铠甲',
  },
  {
    name: '龙鳞甲',
    type: 'armor' as EquipmentType,
    rarity: 'legendary',
    price: 8000,
    requiredLevel: 20,
    defenseBonus: 80,
    hpBonus: 200,
    description: '用龙之鳞片打造的传说级铠甲',
  },
  {
    name: '铁头盔',
    type: 'helmet' as EquipmentType,
    rarity: 'common',
    price: 60,
    requiredLevel: 1,
    defenseBonus: 3,
    hpBonus: 10,
    description: '普通的铁制头盔',
  },
  {
    name: '魔法头环',
    type: 'helmet' as EquipmentType,
    rarity: 'epic',
    price: 1500,
    requiredLevel: 10,
    defenseBonus: 20,
    hpBonus: 50,
    critRateBonus: 3,
    description: '能够增强精神力的魔法头环',
  },
  {
    name: '迅捷之靴',
    type: 'boots' as EquipmentType,
    rarity: 'rare',
    price: 350,
    requiredLevel: 5,
    attackBonus: 5,
    description: '穿上后行动更加敏捷',
  },
  {
    name: '幸运戒指',
    type: 'accessory' as EquipmentType,
    rarity: 'epic',
    price: 2500,
    requiredLevel: 15,
    critRateBonus: 10,
    attackBonus: 10,
    description: '据说能带来好运的神秘戒指',
  },
];

const rarityColors = {
  common: '#95a5a6',
  rare: '#3498db',
  epic: '#9b59b6',
  legendary: '#f39c12',
};

const rarityNames = {
  common: '普通',
  rare: '稀有',
  epic: '史诗',
  legendary: '传说',
};

// 血瓶配置
const healthPotions = [
  { type: 'small', name: '小型血瓶', healAmount: 20, price: 50, color: '#e74c3c' },
  { type: 'medium', name: '中型血瓶', healAmount: 50, price: 100, color: '#c0392b' },
  { type: 'large', name: '大型血瓶', healAmount: 100, price: 180, color: '#a93226' },
];

const typeNames = {
  weapon: '武器',
  armor: '护甲',
  helmet: '头盔',
  boots: '靴子',
  accessory: '饰品',
};

const typeIcons = {
  weapon: <Sword size={20} />,
  armor: <Shield size={20} />,
  helmet: <Sparkles size={20} />,
  boots: <Zap size={20} />,
  accessory: <Sparkles size={20} />,
};

export const EquipmentShop: React.FC<EquipmentShopProps> = ({
  userCoins,
  userLevel,
  userHp = 100,
  userMaxHp = 100,
}) => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('equipment');

  const { data: equipmentsData, isLoading } = useQuery({
    queryKey: ['equipments'],
    queryFn: () => equipmentApi.getList(),
  });

  // 装备购买mutation
  const buyMutation = useMutation({
    mutationFn: (equipmentData: any) => equipmentApi.buy(equipmentData),
    onSuccess: () => {
      message.success('购买成功！');
      queryClient.invalidateQueries({ queryKey: ['equipments'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || '购买失败');
    },
  });

  // 血瓶购买mutation
  const buyPotionMutation = useMutation({
    mutationFn: (type: string) => shopApi.buyHealthPotion(type as any),
    onSuccess: (response) => {
      const data = response.data?.data;
      message.success(`恢复 ${data?.healAmount} 点生命值！当前生命: ${data?.currentHp}/${data?.maxHp}`);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || '购买失败');
    },
  });

  const handleBuy = (item: typeof equipmentTemplates[0]) => {
    if (userCoins < item.price) {
      message.error('金币不足！');
      return;
    }
    if (userLevel < item.requiredLevel) {
      message.error(`需要达到 ${item.requiredLevel} 级才能购买`);
      return;
    }
    buyMutation.mutate(item);
  };

  const filteredItems =
    activeTab === 'all' || activeTab === 'equipment'
      ? equipmentTemplates
      : equipmentTemplates.filter((item) => item.type === activeTab);

  const handleBuyPotion = (type: string, price: number) => {
    if (userCoins < price) {
      message.error('金币不足！');
      return;
    }
    if (userHp >= userMaxHp) {
      message.warning('生命值已满！');
      return;
    }
    buyPotionMutation.mutate(type);
  };

  const renderEquipmentCard = (item: typeof equipmentTemplates[0]) => {
    const canAfford = userCoins >= item.price;
    const canUse = userLevel >= item.requiredLevel;
    const rarityColor = rarityColors[item.rarity as keyof typeof rarityColors];

    return (
      <div
        key={item.name}
        className="shop-item"
        style={{
          borderColor: canAfford && canUse ? rarityColor : '#555',
          opacity: canAfford && canUse ? 1 : 0.6,
        }}
      >
        <div className="flex justify-center mb-3">{typeIcons[item.type]}</div>
        <h3 className="text-white font-bold mb-2">{item.name}</h3>

        <div
          className="inline-block px-2 py-1 rounded text-xs font-bold mb-2"
          style={{
            backgroundColor: `${rarityColor}20`,
            color: rarityColor,
            border: `1px solid ${rarityColor}`,
          }}
        >
          {rarityNames[item.rarity as keyof typeof rarityNames]}
        </div>

        <p className="text-gray-400 text-sm mb-3 min-h-[40px]">
          {item.description}
        </p>

        <div className="text-left text-sm space-y-1 mb-3">
          {item.attackBonus > 0 && (
            <div className="text-red-400">⚔️ 攻击 +{item.attackBonus}</div>
          )}
          {item.defenseBonus > 0 && (
            <div className="text-blue-400">🛡️ 防御 +{item.defenseBonus}</div>
          )}
          {item.hpBonus > 0 && (
            <div className="text-green-400">❤️ 生命 +{item.hpBonus}</div>
          )}
          {item.critRateBonus > 0 && (
            <div className="text-yellow-400">⚡ 暴击 +{item.critRateBonus}%</div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="shop-item-price flex items-center gap-1">
            💰 {item.price}
          </div>
          <Button
            type="primary"
            size="small"
            icon={<ShoppingCart size={14} />}
            onClick={() => handleBuy(item)}
            disabled={!canAfford || !canUse || buyMutation.isPending}
            loading={buyMutation.isPending}
            style={{
              background: canAfford && canUse ? '#27ae60' : '#555',
            }}
          >
            {!canAfford ? '金币不足' : !canUse ? `需${item.requiredLevel}级` : '购买'}
          </Button>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <Spin />
      </div>
    );
  }

  // 血瓶卡片渲染
  const renderPotionCard = (potion: typeof healthPotions[0]) => {
    const canAfford = userCoins >= potion.price;
    const isFullHp = userHp >= userMaxHp;

    return (
      <div
        key={potion.type}
        className="shop-item"
        style={{
          borderColor: canAfford ? potion.color : '#555',
          opacity: canAfford && !isFullHp ? 1 : 0.6,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #2d1f1f 100%)',
        }}
      >
        <div className="flex justify-center mb-3">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{
              background: `radial-gradient(circle, ${potion.color}40 0%, transparent 70%)`,
              border: `2px solid ${potion.color}`,
            }}
          >
            🧪
          </div>
        </div>
        <h3 className="text-white font-bold mb-2">{potion.name}</h3>

        <div
          className="inline-block px-2 py-1 rounded text-xs font-bold mb-2"
          style={{
            backgroundColor: `${potion.color}20`,
            color: potion.color,
            border: `1px solid ${potion.color}`,
          }}
        >
          消耗品
        </div>

        <p className="text-gray-400 text-sm mb-3">
          恢复 {potion.healAmount} 点生命值
        </p>

        <div className="text-center text-green-400 text-sm mb-3">
          ❤️ +{potion.healAmount} HP
        </div>

        <div className="flex items-center justify-between">
          <div className="shop-item-price flex items-center gap-1">
            💰 {potion.price}
          </div>
          <Button
            type="primary"
            size="small"
            icon={<Heart size={14} />}
            onClick={() => handleBuyPotion(potion.type, potion.price)}
            disabled={!canAfford || isFullHp || buyPotionMutation.isPending}
            loading={buyPotionMutation.isPending}
            style={{
              background: canAfford && !isFullHp ? potion.color : '#555',
            }}
          >
            {isFullHp ? '已满血' : !canAfford ? '金币不足' : '购买'}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="game-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="game-subtitle flex items-center gap-2">
          <ShoppingCart />
          商店
        </h2>
        <div className="flex items-center gap-4">
          <div className="game-stat">
            <Heart size={16} className="text-red-500" />
            <span className="text-red-400">{userHp}/{userMaxHp} HP</span>
          </div>
          <div className="game-stat">
            <span className="text-yellow-400">💰 {userCoins} 金币</span>
          </div>
        </div>
      </div>

      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          { key: 'equipment', label: '⚔️ 装备' },
          { key: 'weapon', label: '⚔️ 武器' },
          { key: 'armor', label: '🛡️ 护甲' },
          { key: 'helmet', label: '✨ 头盔' },
          { key: 'boots', label: '⚡ 靴子' },
          { key: 'accessory', label: '💍 饰品' },
          { key: 'consumable', label: '🧪 消耗品' },
        ]}
      />

      {activeTab === 'consumable' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {healthPotions.map(renderPotionCard)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map(renderEquipmentCard)}
        </div>
      )}
    </div>
  );
};
