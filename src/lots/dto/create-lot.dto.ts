import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateLotDto {
  @IsString()
  @IsNotEmpty()
  nom!: string;

  @IsNumber()
  @Min(0)
  budgetPrevu!: number;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  avancement?: number;
}
