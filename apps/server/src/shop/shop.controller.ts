import { Controller, Get, Post, UseGuards, Req, Body, BadRequestException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';

interface HealthPotionType {
  healAmount: number;
  price: number;
  name: string;
}

const HEALTH_POTIONS: Record<string, HealthPotionType> = {
  small: { healAmount: 20, price: 50, name: '小型血瓶' },
  medium: { healAmount: 50, price: 100, name: '中型血瓶' },
  large: { healAmount: 100, price: 180, name: '大型血瓶' },
};

@Controller('shop')
@UseGuards(JwtAuthGuard)
export class ShopController {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  @Get('items')
  async getShopItems() {
    const items = [
      {
        id: 'health-potion-small',
        name: '小型血瓶',
        type: 'consumable',
        price: 50,
        description: '恢复20点生命值',
        effect: 'heal:20',
      },
      {
        id: 'health-potion-medium',
        name: '中型血瓶',
        type: 'consumable',
        price: 100,
        description: '恢复50点生命值',
        effect: 'heal:50',
      },
      {
        id: 'health-potion-large',
        name: '大型血瓶',
        type: 'consumable',
        price: 180,
        description: '恢复100点生命值',
        effect: 'heal:100',
      },
      {
        id: 'exp-boost',
        name: '经验药水',
        type: 'consumable',
        price: 200,
        description: '增加50%经验获取，持续1小时',
        effect: 'exp_boost:50',
      },
      {
        id: 'coin-boost',
        name: '金币加成',
        type: 'consumable',
        price: 150,
        description: '增加50%金币获取，持续1小时',
        effect: 'coin_boost:50',
      },
    ];

    return {
      data: items,
      message: '获取商店物品成功',
    };
  }

  @Post('health-potion')
  async buyHealthPotion(
    @Req() req: any,
    @Body('type') type: 'small' | 'medium' | 'large',
  ) {
    const user = await this.userRepo.findOne({ where: { id: req.user.userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    const potion = HEALTH_POTIONS[type];
    if (!potion) {
      throw new BadRequestException('无效的血瓶类型');
    }

    if (user.coins < potion.price) {
      throw new BadRequestException('金币不足');
    }

    if (user.hp >= user.maxHp) {
      throw new BadRequestException('生命值已满');
    }

    // 扣除金币
    user.coins -= potion.price;

    // 恢复生命值
    const oldHp = user.hp;
    user.hp = Math.min(user.maxHp, user.hp + potion.healAmount);
    const actualHeal = user.hp - oldHp;

    await this.userRepo.save(user);

    return {
      data: {
        healAmount: actualHeal,
        remainingCoins: user.coins,
        currentHp: user.hp,
        maxHp: user.maxHp,
      },
      message: `使用${potion.name}，恢复${actualHeal}点生命值`,
    };
  }
}
