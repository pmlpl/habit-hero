import { Controller, Get, Post, UseGuards, Req, Param, HttpCode, Body, BadRequestException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { EquipmentService } from './equipment.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Equipment, EquipmentType, EquipmentRarity } from '../entities/equipment.entity';

@Controller('equipments')
@UseGuards(JwtAuthGuard)
export class EquipmentController {
  constructor(
    private equipmentService: EquipmentService,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Equipment) private eqRepo: Repository<Equipment>,
  ) {}

  // 获取用户所有装备
  @Get()
  async getUserEquipments(@Req() req: any) {
    const equipments = await this.equipmentService.getUserEquipments(
      req.user.userId,
    );
    return {
      data: equipments,
      message: '获取装备列表成功',
    };
  }

  // 装备装备
  @Post(':id/equip')
  @HttpCode(200)
  async equipEquipment(@Req() req: any, @Param('id') equipmentId: string) {
    await this.equipmentService.equipEquipment(req.user.userId, Number(equipmentId));
    return {
      message: '装备成功',
    };
  }

  // 卸下装备
  @Post(':id/unequip')
  @HttpCode(200)
  async unequipEquipment(@Param('id') equipmentId: string) {
    await this.equipmentService.unequipEquipment(Number(equipmentId));
    return {
      message: '卸下装备成功',
    };
  }

  // 购买装备
  @Post('buy')
  async buyEquipment(
    @Req() req: any,
    @Body() body: {
      name: string;
      type: EquipmentType;
      rarity: string;
      price: number;
      requiredLevel: number;
      attackBonus?: number;
      defenseBonus?: number;
      hpBonus?: number;
      critRateBonus?: number;
    },
  ) {
    const user = await this.userRepo.findOne({ where: { id: req.user.userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    // 检查金币
    if (user.coins < body.price) {
      throw new BadRequestException('金币不足');
    }

    // 检查等级
    if (user.level < body.requiredLevel) {
      throw new BadRequestException(`需要达到${body.requiredLevel}级才能购买`);
    }

    // 扣除金币
    user.coins -= body.price;
    await this.userRepo.save(user);

    // 创建装备
    const equipment = this.eqRepo.create({
      userId: req.user.userId,
      name: body.name,
      type: body.type,
      rarity: body.rarity as EquipmentRarity,
      attackBonus: body.attackBonus || 0,
      defenseBonus: body.defenseBonus || 0,
      hpBonus: body.hpBonus || 0,
      critRateBonus: body.critRateBonus || 0,
      requiredLevel: body.requiredLevel,
      isEquipped: false,
      iconUrl: `/assets/equipments/${body.type}_${body.rarity}.png`,
    });

    const savedEquipment = await this.eqRepo.save(equipment);

    return {
      data: savedEquipment,
      message: '购买成功',
    };
  }

  // 出售装备
  @Post(':id/sell')
  async sellEquipment(@Req() req: any, @Param('id') equipmentId: string) {
    const equipment = await this.eqRepo.findOne({
      where: { id: Number(equipmentId), userId: req.user.userId },
    });

    if (!equipment) {
      throw new BadRequestException('装备不存在');
    }

    // 计算出售价格（原价的30%）
    const sellPrice = Math.floor(this.calculateEquipmentValue(equipment) * 0.3);

    // 增加金币
    const user = await this.userRepo.findOne({ where: { id: req.user.userId } });
    if (user) {
      user.coins += sellPrice;
      await this.userRepo.save(user);
    }

    // 删除装备
    await this.eqRepo.remove(equipment);

    return {
      data: { sellPrice },
      message: `出售成功，获得${sellPrice}金币`,
    };
  }

  private calculateEquipmentValue(equipment: Equipment): number {
    const rarityMultiplier = {
      [EquipmentRarity.COMMON]: 1,
      [EquipmentRarity.RARE]: 2,
      [EquipmentRarity.EPIC]: 5,
      [EquipmentRarity.LEGENDARY]: 20,
    };

    const baseValue =
      (equipment.attackBonus + equipment.defenseBonus + equipment.hpBonus / 2) * 10;

    return Math.floor(baseValue * rarityMultiplier[equipment.rarity]);
  }
}
