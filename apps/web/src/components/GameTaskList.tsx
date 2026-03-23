import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Tag, Modal, Empty, Spin, message, Tabs, Tooltip, Popconfirm } from 'antd';
import { Task, TaskCategory } from '@/types/api.types';
import { taskApi } from '@/api/task.api';
import { bossApi } from '@/api/boss.api';
import { useBossStore } from '@/stores/boss.store';
import {
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  CalendarOutlined,
  FlagOutlined,
  StarOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { EquipmentDropModal } from './EquipmentDropModal';

interface GameTaskListProps {
  bossId?: number;
  bossStatus?: string;
}

const categoryConfig = {
  main: { label: '主线任务', color: '#e74c3c', icon: <FlagOutlined /> },
  daily: { label: '日常任务', color: '#3498db', icon: <CalendarOutlined /> },
  weekly: { label: '周常任务', color: '#9b59b6', icon: <ClockCircleOutlined /> },
  side: { label: '支线任务', color: '#2ecc71', icon: <StarOutlined /> },
};

const difficultyConfig = {
  1: { stars: '★', color: '#27ae60', label: '简单' },
  2: { stars: '★★', color: '#3498db', label: '普通' },
  3: { stars: '★★★', color: '#f39c12', label: '困难' },
  4: { stars: '★★★★', color: '#e74c3c', label: '专家' },
  5: { stars: '★★★★★', color: '#9b59b6', label: '传说' },
};

export const GameTaskList: React.FC<GameTaskListProps> = ({ bossId, bossStatus }) => {
  const queryClient = useQueryClient();
  const { updateBossHp, defeatBoss } = useBossStore();
  const [activeCategory, setActiveCategory] = useState<TaskCategory | 'all'>('all');
  const [dropEquipment, setDropEquipment] = useState<any>(null);
  const [isDropModalOpen, setIsDropModalOpen] = useState(false);
  const [completingTaskId, setCompletingTaskId] = useState<number | null>(null);

  const { data: tasksResponse, isLoading } = useQuery({
    queryKey: ['tasks', activeCategory],
    queryFn: () =>
      activeCategory === 'all'
        ? taskApi.getList()
        : taskApi.getListByCategory(activeCategory),
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const tasks: Task[] = tasksResponse?.data?.data || [];

  // 按分类分组任务
  const tasksByCategory = {
    main: tasks.filter((t) => t.category === 'main'),
    daily: tasks.filter((t) => t.category === 'daily'),
    weekly: tasks.filter((t) => t.category === 'weekly'),
    side: tasks.filter((t) => t.category === 'side'),
  };

  const handleEquip = async () => {
    if (dropEquipment) {
      try {
        await bossApi.equipEquipment(dropEquipment.id);
        message.success('装备成功！');
        setIsDropModalOpen(false);
        queryClient.invalidateQueries({ queryKey: ['equipments'] });
      } catch (error) {
        message.error('装备失败');
      }
    }
  };

  const completeMutation = useMutation({
    mutationFn: ({ taskId, bossId }: { taskId: number; bossId: number }) =>
      bossApi.attack(String(bossId), String(taskId)),
    onError: (error: any) => {
      setCompletingTaskId(null);
      Modal.error({
        title: '任务完成失败',
        content: error.response?.data?.message || '操作失败',
      });
    },
    onSuccess: (response, variables) => {
      setCompletingTaskId(null);
      const result = response.data?.data;
      if (result) {
        updateBossHp(result.remainingHp);
        if (result.defeated) {
          defeatBoss();
          Modal.success({
            title: 'BOSS击败！',
            content: `获得 ${result.rewards?.exp} 经验值和 ${result.rewards?.coins} 金币！`,
          });

          if (result.droppedEquipment) {
            setDropEquipment(result.droppedEquipment);
            setIsDropModalOpen(true);
          }
        } else {
          message.success(`任务完成！造成 ${result.damage} 点伤害${result.isCritical ? ' (暴击!)' : ''}`);
        }
      }
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['currentBoss'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (taskId: number) => taskApi.delete(taskId),
    onSuccess: () => {
      message.success('任务已删除');
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: () => {
      message.error('删除任务失败');
    },
  });

  const handleCompleteTask = (task: Task) => {
    if (!bossId || bossStatus !== 'alive') {
      message.warning('当前没有活跃的Boss战斗');
      return;
    }
    setCompletingTaskId(task.id);
    completeMutation.mutate({ taskId: task.id, bossId });
  };

  const handleDeleteTask = (taskId: number) => {
    deleteMutation.mutate(taskId);
  };

  const renderTaskCard = (task: Task) => {
    const difficulty = difficultyConfig[task.difficulty];
    const category = categoryConfig[task.category];
    const isCompleting = completingTaskId === task.id;

    return (
      <div
        key={task.id}
        className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}
      >
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Tag
                color={category.color}
                className="flex items-center gap-1"
              >
                {category.icon}
                {category.label}
              </Tag>
              <Tooltip title={difficulty.label}>
                <span style={{ color: difficulty.color }}>
                  {difficulty.stars}
                </span>
              </Tooltip>
              {task.status === 'completed' && (
                <Tag color="success" icon={<CheckCircleOutlined />}>
                  已完成
                </Tag>
              )}
            </div>
            <h3 className="text-lg font-medium text-white mb-1">
              {task.title}
            </h3>
            {task.description && (
              <p className="text-gray-400 text-sm mb-2">{task.description}</p>
            )}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              {task.dueDate && (
                <span className="flex items-center gap-1">
                  <ClockCircleOutlined />
                  截止: {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
              {task.damage && task.damage > 0 && (
                <span className="text-red-400 flex items-center gap-1">
                  <ThunderboltOutlined />
                  造成 {task.damage} 点伤害
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {task.status !== 'completed' && bossStatus === 'alive' && (
              <Button
                type="primary"
                icon={<CheckCircleOutlined />}
                onClick={() => handleCompleteTask(task)}
                loading={isCompleting}
                className="game-btn-success"
              >
                完成
              </Button>
            )}
            <Popconfirm
              title="确定删除此任务？"
              description="删除后无法恢复"
              onConfirm={() => handleDeleteTask(task.id)}
              okText="删除"
              cancelText="取消"
              okButtonProps={{ danger: true }}
            >
              <Button
                type="text"
                icon={<DeleteOutlined />}
                className="text-gray-500 hover:text-red-400"
              />
            </Popconfirm>
          </div>
        </div>
      </div>
    );
  };

  const renderTaskList = (taskList: Task[], emptyText: string) => {
    if (isLoading) {
      return (
        <div className="text-center py-8">
          <Spin />
          <p className="mt-2 text-gray-500">加载任务中...</p>
        </div>
      );
    }

    if (!taskList || taskList.length === 0) {
      return (
        <Empty
          description={emptyText}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          className="py-8"
        />
      );
    }

    return (
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {taskList.map(renderTaskCard)}
      </div>
    );
  };

  return (
    <div className="game-card p-6">
      <h2 className="game-subtitle mb-4 flex items-center gap-2">
        <ThunderboltOutlined />
        任务列表
      </h2>

      <Tabs
        activeKey={activeCategory}
        onChange={(key) => setActiveCategory(key as TaskCategory | 'all')}
        className="game-tabs"
        items={[
          {
            key: 'all',
            label: (
              <span className="flex items-center gap-1">
                📋 全部 ({tasks.length})
              </span>
            ),
            children: renderTaskList(tasks, '暂无任务，快去创建新任务吧！'),
          },
          {
            key: 'main',
            label: (
              <span className="flex items-center gap-1" style={{ color: '#e74c3c' }}>
                <FlagOutlined />
                主线 ({tasksByCategory.main.length})
              </span>
            ),
            children: renderTaskList(tasksByCategory.main, '暂无主线任务'),
          },
          {
            key: 'daily',
            label: (
              <span className="flex items-center gap-1" style={{ color: '#3498db' }}>
                <CalendarOutlined />
                日常 ({tasksByCategory.daily.length})
              </span>
            ),
            children: renderTaskList(tasksByCategory.daily, '暂无日常任务'),
          },
          {
            key: 'weekly',
            label: (
              <span className="flex items-center gap-1" style={{ color: '#9b59b6' }}>
                <ClockCircleOutlined />
                周常 ({tasksByCategory.weekly.length})
              </span>
            ),
            children: renderTaskList(tasksByCategory.weekly, '暂无周常任务'),
          },
          {
            key: 'side',
            label: (
              <span className="flex items-center gap-1" style={{ color: '#2ecc71' }}>
                <StarOutlined />
                支线 ({tasksByCategory.side.length})
              </span>
            ),
            children: renderTaskList(tasksByCategory.side, '暂无支线任务'),
          },
        ]}
      />

      {/* 装备掉落弹窗 */}
      {dropEquipment && (
        <EquipmentDropModal
          equipment={dropEquipment}
          visible={isDropModalOpen}
          onClose={() => setIsDropModalOpen(false)}
          onEquip={handleEquip}
        />
      )}
    </div>
  );
};
