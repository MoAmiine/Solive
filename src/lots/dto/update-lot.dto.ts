import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class UpdateLotDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  nom?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  budgetPrevu?: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  avancement?: number;
}
