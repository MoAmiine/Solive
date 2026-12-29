import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Chantier, Role } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
import { ChantiersService } from './chantiers.service';
import { CreateChantierDto } from './dto/create-chantier.dto';
import { FilterChantierDto } from './dto/filter-chantier.dto';
import { UpdateChantierDto } from './dto/update-chantier.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('chantiers')
export class ChantiersController {
  constructor(private readonly chantiersService: ChantiersService) {}

  @Get()
  findAll(
    @Query() query: FilterChantierDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<PaginatedResponse<Chantier>> {
    return this.chantiersService.findAll(query, user);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: JwtPayload) {
    return this.chantiersService.findOne(id, user);
  }

  @Roles(Role.CONDUCTEUR, Role.ADMIN)
  @Post()
  create(
    @Body() dto: CreateChantierDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<Chantier> {
    return this.chantiersService.create(dto, user);
  }

  @Roles(Role.CONDUCTEUR, Role.ADMIN)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateChantierDto,
  ): Promise<Chantier> {
    return this.chantiersService.update(id, dto);
  }
}
