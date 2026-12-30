import { Injectable, NotFoundException } from '@nestjs/common';
import { LotTechnique } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLotDto } from './dto/create-lot.dto';
import { UpdateLotDto } from './dto/update-lot.dto';

@Injectable()
export class LotsService {
  constructor(private readonly prisma: PrismaService) {}

  async findByChantier(chantierId: string): Promise<LotTechnique[]> {
    const chantier = await this.prisma.chantier.findUnique({
      where: { id: chantierId },
    });
    if (!chantier) {
      throw new NotFoundException(`Chantier ${chantierId} introuvable`);
    }

    return this.prisma.lotTechnique.findMany({
      where: { chantierId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(chantierId: string, dto: CreateLotDto): Promise<LotTechnique> {
    const chantier = await this.prisma.chantier.findUnique({
      where: { id: chantierId },
    });
    if (!chantier) {
      throw new NotFoundException(`Chantier ${chantierId} introuvable`);
    }

    const lot = await this.prisma.lotTechnique.create({
      data: {
        chantierId,
        nom: dto.nom,
        budgetPrevu: dto.budgetPrevu,
        avancement: dto.avancement ?? 0,
      },
    });

    await this.recalculerAvancementChantier(chantierId);
    return lot;
  }

  async update(lotId: string, dto: UpdateLotDto): Promise<LotTechnique> {
    const lot = await this.prisma.lotTechnique.findUnique({
      where: { id: lotId },
    });
    if (!lot) {
      throw new NotFoundException(`Lot ${lotId} introuvable`);
    }

    const updatedLot = await this.prisma.lotTechnique.update({
      where: { id: lotId },
      data: {
        nom: dto.nom,
        budgetPrevu: dto.budgetPrevu,
        avancement: dto.avancement,
      },
    });

    await this.recalculerAvancementChantier(lot.chantierId);
    return updatedLot;
  }

  async recalculerAvancementChantier(chantierId: string): Promise<number> {
    const lots = await this.prisma.lotTechnique.findMany({
      where: { chantierId },
      select: { avancement: true },
    });

    const avancementGlobal =
      lots.length === 0
        ? 0
        : Math.round(
            lots.reduce((sum, item) => sum + item.avancement, 0) / lots.length,
          );

    await this.prisma.chantier.update({
      where: { id: chantierId },
      data: { avancementGlobal },
    });

    return avancementGlobal;
  }
}
