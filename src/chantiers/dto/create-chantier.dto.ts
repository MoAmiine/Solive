import { StatutChantier } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateChantierDto {
  @IsString()
  @IsNotEmpty()
  nom!: string;

  @IsString()
  @IsNotEmpty()
  ville!: string;

  @IsString()
  @IsNotEmpty()
  adresse!: string;

  @IsEnum(StatutChantier)
  @IsOptional()
  statut?: StatutChantier;

  @IsDateString()
  dateDebut!: string;

  @IsDateString()
  @IsOptional()
  dateFinPrevue?: string;

  @IsUUID()
  @IsOptional()
  chefChantierId?: string;
}