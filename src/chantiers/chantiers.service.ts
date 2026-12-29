import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Chantier, Prisma, Role } from '@prisma/client';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChantierDto } from './dto/create-chantier.dto';
import { FilterChantierDto } from './dto/filter-chantier.dto';
import { UpdateChantierDto } from './dto/update-chantier.dto';

@Injectable()
export class ChantiersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    query: FilterChantierDto,
    currentUser: JwtPayload,
  ): Promise<PaginatedResponse<Chantier>> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.ChantierWhereInput = {};

    if (query.statut) {
      where.statut = query.statut;
    }

    if (query.ville) {
      where.ville = { contains: query.ville, mode: 'insensitive' };
    }

    if (currentUser.role === Role.CHEF_CHANTIER) {
      where.chefChantierId = currentUser.sub;
    } else if (query.chefChantierId) {
      where.chefChantierId = query.chefChantierId;
    }

    const [items, total] = await Promise.all([
      this.prisma.chantier.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.chantier.count({ where }),
    ]);

    return { items, total, page, limit };
  }

  async findOne(id: string, currentUser: JwtPayload) {
    const chantier = await this.prisma.chantier.findUnique({
      where: { id },
      include: {
        lots: { orderBy: { createdAt: 'asc' } },
        rapports: { orderBy: { date: 'desc' }, take: 5 },
      },
    });

    if (!chantier) {
      throw new NotFoundException(`Chantier ${id} introuvable`);
    }

    if (
      currentUser.role === Role.CHEF_CHANTIER &&
      chantier.chefChantierId !== currentUser.sub
    ) {
      throw new ForbiddenException(
        'Vous ne pouvez consulter que les chantiers qui vous sont affectés',
      );
    }

    return chantier;
  }

  async create(
    dto: CreateChantierDto,
    currentUser: JwtPayload,
  ): Promise<Chantier> {
    return this.prisma.chantier.create({
      data: {
        nom: dto.nom,
        ville: dto.ville,
        adresse: dto.adresse,
        statut: dto.statut,
        dateDebut: new Date(dto.dateDebut),
        dateFinPrevue: dto.dateFinPrevue ? new Date(dto.dateFinPrevue) : null,
        conducteurId: currentUser.sub,
        chefChantierId: dto.chefChantierId ?? null,
      },
    });
  }

  async update(id: string, dto: UpdateChantierDto): Promise<Chantier> {
    const exists = await this.prisma.chantier.findUnique({ where: { id } });
    if (!exists) {
      throw new NotFoundException(`Chantier ${id} introuvable`);
    }

    return this.prisma.chantier.update({
      where: { id },
      data: {
        nom: dto.nom,
        ville: dto.ville,
        adresse: dto.adresse,
        statut: dto.statut,
        dateDebut: dto.dateDebut ? new Date(dto.dateDebut) : undefined,
        dateFinPrevue: dto.dateFinPrevue
          ? new Date(dto.dateFinPrevue)
          : undefined,
        chefChantierId: dto.chefChantierId,
      },
    });
  }
}
