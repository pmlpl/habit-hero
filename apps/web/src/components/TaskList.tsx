import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, Button, Tag, Modal, Empty, Spin, message } from 'antd';
import { Task } from '@/types/api.types';
import { taskApi } from '@/api/task.api';
import { bossApi } from '@/api/boss.api';
import { useBossStore } from '@/stores/boss.store';
import { CheckCircleOutlined } from '@ant-design/icons';
import { EquipmentDropModal } from './EquipmentDropModal';

export const TaskList: React.FC = () => {
  const queryClient = useQueryClient();
  const { currentBoss, updateBossHp, defeatBoss } = useBossStore();
  const [dropEquipment, setDropEquipment] = useState<any>(null);
  const [isDropModalOpen, setIsDropModalOpen] = useState(false);

  const { data: tasksResponse, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => taskApi.getList(),
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const tasks = tasksResponse?.data?.data || [];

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
    mutationFn: ({ taskId, bossId }: { taskId: string; bossId: string }) =>
      bossApi.attack(bossId, taskId),
    onError: (error: any) => {
      Modal.error({
        title: '任务完成失败',
        content: error.response?.data?.message || '操作失败',
      });
    },
    onSuccess: (response) => {
      const result = response.data?.data;
      if (result) {
        updateBossHp(result.remainingHp);
        if (result.defeated) {
          defeatBoss();
          Modal.success({
            title: 'BOSS击败！',
            content: `获得 ${result.rewards?.exp} 经验值和 ${result.rewards?.coins} 金币！`,
          });

          // 处理装备掉落
          if (result.droppedEquipment) {
            setDropEquipment(result.droppedEquipment);
            setIsDropModalOpen(true);
          }
        }
      }
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['currentBoss'] });
    },
  });

  const getDifficultyColor = (d: number) => {
    const colors = ['green', 'blue', 'orange', 'red', 'purple'];
    return colors[d - 1] || 'default';
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <Spin />
        <p className="mt-2 text-gray-500">加载任务中...</p>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <Empty
        description="暂无任务"
        image={Empty.PRESENTED_IMAGE_SIMPLE}
      />
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task: Task) => (
        <Card
          key={task.id}
          className="hover:shadow-lg transition-shadow"
          actions={[
            task.status === 'pending' && currentBoss?.status === 'alive' && (
              <Button
                type="primary"
                icon={<CheckCircleOutlined />}
                onClick={() => completeMutation.mutate({
                  taskId: task.id,
                  bossId: currentBoss.id
                })}
                loading={completeMutation.isPending}
              >
                完成任务
              </Button>
            ),
            task.status === 'completed' && (
              <Tag color="success">已完成</Tag>
            ),
          ].filter(Boolean)}
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-medium">{task.title}</h3>
              <p className="text-gray-500 mt-1">{task.description}</p>
              <div className="mt-2 space-x-2">
                <Tag color={getDifficultyColor(task.difficulty)}>
                  {'★'.repeat(task.difficulty)}
                </Tag>
                {task.dueDate && (
                  <Tag>截止: {new Date(task.dueDate).toLocaleDateString()}</Tag>
                )}
                {task.damage && (
                  <Tag color="red">造成 {task.damage} 点伤害</Tag>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}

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
