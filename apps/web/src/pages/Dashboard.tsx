import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Modal, Form, Input, Select, message, Tabs, Row, Col } from 'antd';
import { useAuthStore } from '@/stores/auth.store';
import { BattleScene } from '@/components/BattleScene';
import { GameTaskList } from '@/components/GameTaskList';
import { EquipmentShop } from '@/components/EquipmentShop';
import { EquipmentManager } from '@/components/EquipmentManager';
import { HeroCharacter } from '@/components/characters';
import { LevelUpModal } from '@/components/LevelUpModal';
import { apiClient } from '@/api/client';
import { equipmentApi } from '@/api/equipment.api';
import { useBossStore } from '@/stores/boss.store';
import {
  LogoutOutlined,
  PlusOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
  DollarOutlined,
  FireOutlined,
  UserOutlined,
  ShoppingOutlined,
  SettingOutlined,
  HeartOutlined,
  DownOutlined,
} from '@ant-design/icons';
import '../styles/game-theme.css';

const { Option } = Select;

const Dashboard: React.FC = () => {
  const { user, logout } = useAuthStore();
  const queryClient = useQueryClient();
  const { setCurrentBoss } = useBossStore();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskForm] = Form.useForm();
  const [activeTab, setActiveTab] = useState('battle');

  // 升级弹窗状态
  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState(false);
  const [previousLevel, setPreviousLevel] = useState(1);
  const [newLevel, setNewLevel] = useState(1);
  const [remainingExp, setRemainingExp] = useState(0);

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  // 生成新Boss
  const generateNewBoss = async () => {
    try {
      const response = await apiClient.post('/bosses/generate');
      const newBoss = response.data?.data;
      setCurrentBoss(newBoss);
      queryClient.invalidateQueries({ queryKey: ['currentBoss'] });
      Modal.success({
        title: '新的挑战已生成',
        content: `你遇到了强大的${newBoss.name}！`,
      });
    } catch (error: any) {
      Modal.error({
        title: '生成挑战失败',
        content: error.response?.data?.message || '生成Boss失败',
      });
    }
  };

  // 创建任务
  const createTaskMutation = useMutation({
    mutationFn: (values: any) => apiClient.post('/tasks', values),
    onSuccess: () => {
      message.success('任务创建成功！');
      setIsTaskModalOpen(false);
      taskForm.resetFields();
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || '创建任务失败');
    },
  });

  // 获取当前Boss
  const { data: bossResponse} = useQuery({
    queryKey: ['currentBoss'],
    queryFn: async () => {
      const response = await apiClient.get('/bosses/current');
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  // 获取用户信息
  const { data: userData } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const response = await apiClient.get('/auth/profile');
      return response.data;
    },
  });

  // 获取装备列表
  const { data: equipmentsData } = useQuery({
    queryKey: ['equipments'],
    queryFn: () => equipmentApi.getList(),
  });

  const bossData = bossResponse?.data;
  const currentUser = userData?.data || user;
  const heroEquipments = equipmentsData?.data?.data || [];

  // 计算装备加成后的生命值
  const equippedItems = heroEquipments.filter((e: any) => e.isEquipped);
  const totalMaxHp = (currentUser?.maxHp || 100) + equippedItems.reduce((sum: number, e: any) => sum + (e.hpBonus || 0), 0);
  const hpBonus = equippedItems.reduce((sum: number, e: any) => sum + (e.hpBonus || 0), 0);
  const totalHp = (currentUser?.hp || totalMaxHp) + hpBonus; // 当前 HP 也加上装备加成

  // 检测是否可以升级
  const checkLevelUp = () => {
    if (!currentUser) return;

    const expNeeded = currentUser.level * 100;
    if (currentUser.exp >= expNeeded) {
      // 可以升级，调用升级API
      handleLevelUp();
    }
  };

  // 升级 mutation
  const levelUpMutation = useMutation({
    mutationFn: () => apiClient.post('/auth/level-up'),
    onSuccess: (response) => {
      const updatedUser = response.data?.data;
      if (updatedUser) {
        setPreviousLevel(currentUser?.level || 1);
        setNewLevel(updatedUser.level);
        setRemainingExp(updatedUser.exp);
        setIsLevelUpModalOpen(true);

        // 更新用户信息
        queryClient.invalidateQueries({ queryKey: ['user'] });
        message.success(`恭喜！你升级到了 Lv.${updatedUser.level}！`);
      }
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || '升级失败');
    },
  });

  const handleLevelUp = () => {
    levelUpMutation.mutate();
  };

  // 用户信息变化时检测升级
  useEffect(() => {
    if (currentUser) {
      checkLevelUp();
    }
  }, [currentUser?.exp, currentUser?.level]);

  const handleCreateTask = (values: any) => {
    if (bossData?.id) {
      values.bossId = bossData.id;
    }
    createTaskMutation.mutate(values);
  };

  // 计算经验值进度
  const expForNextLevel = currentUser?.level ? currentUser.level * 100 : 100;
  const expProgress = currentUser?.exp
    ? Math.min((currentUser.exp / expForNextLevel) * 100, 100)
    : 0;

  if (!user) {
    return <div className="game-container p-8">请先登录</div>;
  }

  return (
    <div className="game-container min-h-screen">
      {/* 导航栏 */}
      <nav className="game-nav">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-yellow-400 flex items-center gap-2">
            <TrophyOutlined />
            HabitHero
          </h1>
          <span className="text-gray-400">|</span>
          <span className="text-gray-300">勇者养成系统</span>
        </div>

        <div className="flex items-center gap-6">
          {/* 用户状态栏 */}
          <div className="flex items-center gap-4">
            <div className="game-stat">
              <span className="game-stat-icon">🦸</span>
              <div>
                <div className="game-stat-value text-blue-400">
                  {currentUser?.username}
                </div>
                <div className="game-stat-label">Lv.{currentUser?.level}</div>
              </div>
            </div>

            <div className="game-stat">
              <ThunderboltOutlined className="text-yellow-400" />
              <div>
                <div className="game-stat-value text-yellow-400">
                  {currentUser?.exp}
                </div>
                <div className="game-stat-label">EXP</div>
              </div>
            </div>

            <div className="game-stat">
              <DollarOutlined className="text-yellow-600" />
              <div>
                <div className="game-stat-value text-yellow-600">
                  {currentUser?.coins}
                </div>
                <div className="game-stat-label">金币</div>
              </div>
            </div>

            <div className="game-stat">
              <FireOutlined className="text-red-400" />
              <div>
                <div className="game-stat-value text-red-400">
                  {currentUser?.streakDays}
                </div>
                <div className="game-stat-label">连胜</div>
              </div>
            </div>

            <div className="game-stat">
              <HeartOutlined className="text-red-500" />
              <div>
                <div className="game-stat-value text-red-500">
                  {totalHp}/{totalMaxHp}
                </div>
                <div className="game-stat-label">生命</div>
              </div>
            </div>
          </div>

          <Button
            type="text"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            className="text-gray-400 hover:text-red-400"
          >
            退出
          </Button>
        </div>
      </nav>

      {/* 经验条 */}
      <div className="px-6 py-2 bg-gray-900 border-b border-gray-700">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <span className="text-xs text-gray-400 whitespace-nowrap">
            Lv.{currentUser?.level} → Lv.{(currentUser?.level || 0) + 1}
          </span>
          <div className="flex-1 game-exp-bar">
            <div
              className="game-exp-fill"
              style={{ width: `${expProgress}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap">
            {currentUser?.exp || 0} / {expForNextLevel} EXP
          </span>
        </div>
      </div>

      {/* 主内容区 */}
      <main className="p-6 max-w-7xl mx-auto">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          className="game-tabs"
          tabBarStyle={{
            background: '#0f3460',
            padding: '0 24px',
            borderRadius: '8px 8px 0 0',
            marginBottom: 0,
          }}
          items={[
            {
              key: 'battle',
              label: (
                <span className="flex items-center gap-2 px-2">
                  <ThunderboltOutlined />
                  战斗
                </span>
              ),
              children: (
                <div className="space-y-6">
                  {/* 战斗区域 */}
                  <BattleScene
                    boss={bossData}
                    user={currentUser}
                    heroEquipment={heroEquipments}
                    onGenerateBoss={generateNewBoss}
                    onAttack={() => {}}
                  />

                  {/* 任务列表 */}
                  <GameTaskList
                    bossId={bossData?.id}
                    bossStatus={bossData?.status}
                  />

                  {/* 新建任务按钮 */}
                  {bossData?.status === 'alive' && (
                    <div className="flex justify-center">
                      <Button
                        type="primary"
                        size="large"
                        icon={<PlusOutlined />}
                        onClick={() => setIsTaskModalOpen(true)}
                        className="game-btn-primary"
                      >
                        创建新任务
                      </Button>
                    </div>
                  )}
                </div>
              ),
            },
            {
              key: 'shop',
              label: (
                <span className="flex items-center gap-2 px-2">
                  <ShoppingOutlined />
                  商店
                </span>
              ),
              children: (
                <EquipmentShop
                  userCoins={currentUser?.coins || 0}
                  userLevel={currentUser?.level || 1}
                  userHp={currentUser?.hp || 100}
                  userMaxHp={currentUser?.maxHp || 100}
                />
              ),
            },
            {
              key: 'equipment',
              label: (
                <span className="flex items-center gap-2 px-2">
                  <SettingOutlined />
                  装备
                </span>
              ),
              children: (
                <EquipmentManager 
                  userId={currentUser?.id} 
                  userHp={currentUser?.hp}
                  userMaxHp={currentUser?.maxHp}
                />
              ),
            },
            {
              key: 'character',
              label: (
                <span className="flex items-center gap-2 px-2">
                  <UserOutlined />
                  角色
                </span>
              ),
              children: (
                <div className="game-card p-8">
                  <h2 className="game-subtitle mb-6">角色信息</h2>
                  <Row gutter={[24, 24]}>
                    <Col xs={24} md={8}>
                      <div className="flex flex-col items-center">
                        <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 mb-4">
                          <HeroCharacter
                            equipment={{
                              weapon: heroEquipments.find((e: any) => e.type === 'weapon' && e.isEquipped)?.rarity,
                              helmet: heroEquipments.find((e: any) => e.type === 'helmet' && e.isEquipped)?.rarity,
                              armor: heroEquipments.find((e: any) => e.type === 'armor' && e.isEquipped)?.rarity,
                              boots: heroEquipments.find((e: any) => e.type === 'boots' && e.isEquipped)?.rarity,
                            }}
                          />
                        </div>
                        <h3 className="text-xl font-bold text-white">
                          {currentUser?.username}
                        </h3>
                        <p className="text-blue-400">Lv.{currentUser?.level} 勇者</p>
                      </div>
                    </Col>
                    <Col xs={24} md={16}>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <div className="text-gray-400 text-sm">等级</div>
                          <div className="text-2xl font-bold text-blue-400">
                            {currentUser?.level}
                          </div>
                        </div>
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <div className="text-gray-400 text-sm">生命值</div>
                          <div className="text-2xl font-bold text-red-400">
                            {totalHp}/{totalMaxHp}
                          </div>
                        </div>
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <div className="text-gray-400 text-sm">经验值</div>
                          <div className="text-2xl font-bold text-yellow-400">
                            {currentUser?.exp}
                          </div>
                        </div>
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <div className="text-gray-400 text-sm">金币</div>
                          <div className="text-2xl font-bold text-yellow-600">
                            {currentUser?.coins}
                          </div>
                        </div>
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <div className="text-gray-400 text-sm">连胜天数</div>
                          <div className="text-2xl font-bold text-red-400">
                            {currentUser?.streakDays}
                          </div>
                        </div>
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <div className="text-gray-400 text-sm">完成任务</div>
                          <div className="text-2xl font-bold text-green-400">
                            {currentUser?.totalTasksCompleted}
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              ),
            },
          ]}
        />
      </main>

      {/* 升级弹窗 */}
      <LevelUpModal
        isOpen={isLevelUpModalOpen}
        onClose={() => setIsLevelUpModalOpen(false)}
        previousLevel={previousLevel}
        newLevel={newLevel}
        remainingExp={remainingExp}
      />

      {/* 创建任务弹窗 */}
      <Modal
        title="创建新任务"
        open={isTaskModalOpen}
        onCancel={() => setIsTaskModalOpen(false)}
        footer={null}
        className="game-modal create-task-modal"
        width={600}
      >
        <Form
          form={taskForm}
          layout="vertical"
          onFinish={handleCreateTask}
          className="mt-6 space-y-4"
        >
          <Form.Item
            name="title"
            label={<span className="text-gray-200 font-semibold">📝 任务名称</span>}
            rules={[{ required: true, message: '请输入任务名称' }]}
          >
            <Input
              placeholder="例如：完成项目文档、健身锻炼 30 分钟"
              className="game-input"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="description"
            label={<span className="text-gray-200 font-semibold">📖 任务描述</span>}
          >
            <Input.TextArea
              rows={4}
              placeholder="可选：详细描述任务内容、目标或注意事项"
              className="game-input"
              style={{ minHeight: '100px' }}
            />
          </Form.Item>

          <Row gutter={[24, 0]}>
            <Col span={12}>
              <Form.Item
                name="category"
                label={<span className="text-gray-200 font-semibold">🎯 任务分类</span>}
                initialValue="main"
                style={{ marginBottom: 0 }}
              >
                <Select className="game-input" size="large" suffixIcon={<DownOutlined />}>
                  <Option value="main" className="option-item">
                    <span className="text-red-400 font-medium">🎯 主线任务</span>
                  </Option>
                  <Option value="daily" className="option-item">
                    <span className="text-blue-400 font-medium">📅 日常任务</span>
                  </Option>
                  <Option value="weekly" className="option-item">
                    <span className="text-purple-400 font-medium">📆 周常任务</span>
                  </Option>
                  <Option value="side" className="option-item">
                    <span className="text-green-400 font-medium">⭐ 支线任务</span>
                  </Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="difficulty"
                label={<span className="text-gray-200 font-semibold">⚡ 难度等级</span>}
                initialValue={2}
                style={{ marginBottom: 0 }}
              >
                <Select className="game-input" size="large" suffixIcon={<DownOutlined />}>
                  <Option value={1} className="option-item">
                    <span className="text-green-400 font-medium">★ 简单</span>
                  </Option>
                  <Option value={2} className="option-item">
                    <span className="text-blue-400 font-medium">★★ 普通</span>
                  </Option>
                  <Option value={3} className="option-item">
                    <span className="text-orange-400 font-medium">★★★ 困难</span>
                  </Option>
                  <Option value={4} className="option-item">
                    <span className="text-red-400 font-medium">★★★★ 专家</span>
                  </Option>
                  <Option value={5} className="option-item">
                    <span className="text-purple-400 font-medium">★★★★★ 传说</span>
                  </Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <div className="mt-8 flex justify-end gap-3">
            <Button
              onClick={() => setIsTaskModalOpen(false)}
              size="large"
              className="game-btn-cancel"
            >
              取消
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={createTaskMutation.isPending}
              size="large"
              className="game-btn-primary game-btn-submit"
            >
              🚀 创建任务
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Dashboard;
