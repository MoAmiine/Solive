import { StatutChantier } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class UpdateChantierDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  nom?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  ville?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  adresse?: string;

  @IsEnum(StatutChantier)
  @IsOptional()
  statut?: StatutChantier;

  @IsDateString()
  @IsOptional()
  dateDebut?: string;

  @IsDateString()
  @IsOptional()
  dateFinPrevue?: string;

  @IsUUID()
  @IsOptional()
  chefChantierId?: string;
}