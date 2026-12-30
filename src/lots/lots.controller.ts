import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { LotTechnique, Role } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { CreateLotDto } from './dto/create-lot.dto';
import { UpdateLotDto } from './dto/update-lot.dto';
import { LotsService } from './lots.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class LotsController {
  constructor(private readonly lotsService: LotsService) {}

  @Get('chantiers/:chantierId/lots')
  findByChantier(
    @Param('chantierId', ParseEntityIdPipe) chantierId: string,
  ): Promise<LotTechnique[]> {
    return this.lotsService.findByChantier(chantierId);
  }

  @Roles(Role.CONDUCTEUR, Role.ADMIN)
  @Post('chantiers/:chantierId/lots')
  create(
    @Param('chantierId', ParseEntityIdPipe) chantierId: string,
    @Body() dto: CreateLotDto,
  ): Promise<LotTechnique> {
    return this.lotsService.create(chantierId, dto);
  }

  @Roles(Role.CONDUCTEUR, Role.ADMIN)
  @Patch('lots/:id')
  update(
    @Param('id', ParseEntityIdPipe) id: string,
    @Body() dto: UpdateLotDto,
  ): Promise<LotTechnique> {
    return this.lotsService.update(id, dto);
  }
}
