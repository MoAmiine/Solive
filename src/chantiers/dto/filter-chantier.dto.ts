import { StatutChantier } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';

export class FilterChantierDto {
  @IsEnum(StatutChantier)
  @IsOptional()
  statut?: StatutChantier;

  @IsString()
  @IsOptional()
  ville?: string;

  @IsUUID()
  @IsOptional()
  chefChantierId?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 10;
}