import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, message, Empty, Spin, Modal, Tooltip } from 'antd';
import { Sword, Shield, Sparkles, Zap, Trash2, ShoppingBag } from 'lucide-react';
import { equipmentApi } from '@/api/equipment.api';
import { Equipment, EquipmentType } from '@/types/api.types';
import { HeroCharacter } from './characters';

interface EquipmentManagerProps {
  userId: number;
  userHp?: number;
  userMaxHp?: number;
}

const equipmentSlots: { type: EquipmentType; label: string; icon: React.ReactNode }[] = [
  { type: 'weapon', label: '武器', icon: <Sword size={20} /> },
  { type: 'helmet', label: '头盔', icon: <Sparkles size={20} /> },
  { type: 'armor', label: '护甲', icon: <Shield size={20} /> },
  { type: 'boots', label: '靴子', icon: <Zap size={20} /> },
  { type: 'accessory', label: '饰品', icon: <Sparkles size={20} /> },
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

export const EquipmentManager: React.FC<EquipmentManagerProps> = ({ 
  userId, 
  userHp = 100, 
  userMaxHp = 100 
}) => {
  const queryClient = useQueryClient();
  const [selectedSlot, setSelectedSlot] = useState<EquipmentType | null>(null);
  const [showInventory, setShowInventory] = useState(false);

  const { data: equipmentsData, isLoading } = useQuery({
    queryKey: ['equipments', userId],
    queryFn: () => equipmentApi.getList(),
  });

  const equipments = equipmentsData?.data?.data || [];

  // 获取已装备的物品
  const equippedItems = equipments.filter(e => e.isEquipped);
  const inventoryItems = equipments.filter(e => !e.isEquipped);

  // 计算总属性（包含基础值和装备加成）
  const totalStats = {
    attack: equippedItems.reduce((sum, e) => sum + (e.attackBonus || 0), 10),
    defense: equippedItems.reduce((sum, e) => sum + (e.defenseBonus || 0), 5),
    hp: (userMaxHp || 100) + equippedItems.reduce((sum, e) => sum + (e.hpBonus || 0), 0),
    critRate: equippedItems.reduce((sum, e) => sum + (e.critRateBonus || 0), 0),
  };

  // 装备突变
  const equipMutation = useMutation({
    mutationFn: (equipmentId: number) => equipmentApi.equip(equipmentId),
    onSuccess: () => {
      message.success('装备成功！');
      queryClient.invalidateQueries({ queryKey: ['equipments'] });
    },
    onError: () => message.error('装备失败'),
  });

  // 卸下突变
  const unequipMutation = useMutation({
    mutationFn: (equipmentId: number) => equipmentApi.unequip(equipmentId),
    onSuccess: () => {
      message.success('已卸下装备');
      queryClient.invalidateQueries({ queryKey: ['equipments'] });
    },
    onError: () => message.error('操作失败'),
  });

  // 出售突变
  const sellMutation = useMutation({
    mutationFn: (equipmentId: number) => equipmentApi.sell(equipmentId),
    onSuccess: (response) => {
      const sellPrice = response.data?.data?.sellPrice || 0;
      message.success(`出售成功！获得 ${sellPrice} 金币`);
      queryClient.invalidateQueries({ queryKey: ['equipments'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: () => message.error('出售失败'),
  });

  const handleEquip = (equipment: Equipment) => {
    equipMutation.mutate(equipment.id);
    setShowInventory(false);
    setSelectedSlot(null);
  };

  const handleUnequip = (equipment: Equipment) => {
    unequipMutation.mutate(equipment.id);
  };

  const handleSell = (equipment: Equipment) => {
    Modal.confirm({
      title: '确认出售',
      content: `确定要出售 ${equipment.name} 吗？`,
      onOk: () => sellMutation.mutate(equipment.id),
    });
  };

  const getEquippedItem = (type: EquipmentType) => {
    return equippedItems.find(e => e.type === type);
  };

  const getHeroEquipState = () => ({
    weapon: getEquippedItem('weapon')?.rarity,
    helmet: getEquippedItem('helmet')?.rarity,
    armor: getEquippedItem('armor')?.rarity,
    boots: getEquippedItem('boots')?.rarity,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="game-card p-6">
      <h2 className="game-subtitle mb-6 flex items-center gap-2">
        <Shield />
        装备管理
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 左侧：英雄展示 */}
        <div className="flex flex-col items-center">
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-8 mb-4">
            <HeroCharacter
              equipment={getHeroEquipState()}
            />
          </div>

          {/* 属性面板 */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            <div className="game-stat">
              <Sword size={16} className="text-red-400" />
              <div>
                <div className="text-red-400 font-bold">{totalStats.attack}</div>
                <div className="text-xs text-gray-500">攻击力</div>
              </div>
            </div>
            <div className="game-stat">
              <Shield size={16} className="text-blue-400" />
              <div>
                <div className="text-blue-400 font-bold">{totalStats.defense}</div>
                <div className="text-xs text-gray-500">防御力</div>
              </div>
            </div>
            <div className="game-stat">
              <Sparkles size={16} className="text-green-400" />
              <div>
                <div className="text-green-400 font-bold">{totalStats.hp}</div>
                <div className="text-xs text-gray-500">生命值</div>
              </div>
            </div>
            <div className="game-stat">
              <Zap size={16} className="text-yellow-400" />
              <div>
                <div className="text-yellow-400 font-bold">{totalStats.critRate}%</div>
                <div className="text-xs text-gray-500">暴击率</div>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：装备栏 */}
        <div>
          <h3 className="text-lg font-medium text-white mb-4">装备栏</h3>
          <div className="space-y-3">
            {equipmentSlots.map(({ type, label, icon }) => {
              const equipped = getEquippedItem(type);
              return (
                <div
                  key={type}
                  className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    equipped
                      ? 'bg-gray-800 border-gray-600'
                      : 'bg-gray-900/50 border-gray-700 hover:border-gray-600'
                  }`}
                  onClick={() => {
                    if (equipped) {
                      handleUnequip(equipped);
                    } else {
                      setSelectedSlot(type);
                      setShowInventory(true);
                    }
                  }}
                >
                  {/* 装备槽图标 */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    equipped ? 'bg-gray-700' : 'bg-gray-800'
                  }`}>
                    {equipped ? (
                      <span className="text-2xl">
                        {type === 'weapon' && '⚔️'}
                        {type === 'helmet' && '🪖'}
                        {type === 'armor' && '🛡️'}
                        {type === 'boots' && '👢'}
                        {type === 'accessory' && '💍'}
                      </span>
                    ) : (
                      <span className="text-gray-600">{icon}</span>
                    )}
                  </div>

                  {/* 装备信息 */}
                  <div className="flex-1">
                    <div className="text-gray-400 text-sm">{label}</div>
                    {equipped ? (
                      <div>
                        <span
                          className="font-bold"
                          style={{ color: rarityColors[equipped.rarity] }}
                        >
                          {equipped.name}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">
                          {equipped.attackBonus > 0 && `⚔️+${equipped.attackBonus} `}
                          {equipped.defenseBonus > 0 && `🛡️+${equipped.defenseBonus} `}
                          {equipped.hpBonus > 0 && `❤️+${equipped.hpBonus} `}
                          {equipped.critRateBonus > 0 && `⚡+${equipped.critRateBonus}%`}
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-600">未装备</span>
                    )}
                  </div>

                  {/* 操作按钮 */}
                  {equipped ? (
                    <Button
                      type="text"
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSell(equipped);
                      }}
                      className="text-gray-500 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </Button>
                  ) : (
                    <Button
                      type="primary"
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSlot(type);
                        setShowInventory(true);
                      }}
                    >
                      装备
                    </Button>
                  )}
                </div>
              );
            })}
          </div>

          {/* 背包信息 */}
          <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">背包</span>
              <span className="text-yellow-400">{inventoryItems.length} 件物品</span>
            </div>
          </div>
        </div>
      </div>

      {/* 装备选择弹窗 */}
      <Modal
        title={`选择${selectedSlot ? equipmentSlots.find(s => s.type === selectedSlot)?.label : ''}`}
        open={showInventory}
        onCancel={() => setShowInventory(false)}
        footer={null}
        className="game-modal"
      >
        {selectedSlot && (
          <div className="mt-4 space-y-3 max-h-[400px] overflow-y-auto">
            {inventoryItems
              .filter(item => item.type === selectedSlot)
              .map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors"
                  onClick={() => handleEquip(item)}
                >
                  <div
                    className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl"
                    style={{
                      backgroundColor: `${rarityColors[item.rarity]}20`,
                      border: `2px solid ${rarityColors[item.rarity]}`,
                    }}
                  >
                    {item.type === 'weapon' && '⚔️'}
                    {item.type === 'helmet' && '🪖'}
                    {item.type === 'armor' && '🛡️'}
                    {item.type === 'boots' && '👢'}
                    {item.type === 'accessory' && '💍'}
                  </div>
                  <div className="flex-1">
                    <div
                      className="font-bold"
                      style={{ color: rarityColors[item.rarity] }}
                    >
                      {item.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {rarityNames[item.rarity]} · 需要等级 {item.requiredLevel}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {item.attackBonus > 0 && `攻击+${item.attackBonus} `}
                      {item.defenseBonus > 0 && `防御+${item.defenseBonus} `}
                      {item.hpBonus > 0 && `生命+${item.hpBonus} `}
                      {item.critRateBonus > 0 && `暴击+${item.critRateBonus}%`}
                    </div>
                  </div>
                  <Button type="primary" size="small">
                    装备
                  </Button>
                </div>
              ))}
            {inventoryItems.filter(item => item.type === selectedSlot).length === 0 && (
              <Empty description="该位置没有可装备的道具" />
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
