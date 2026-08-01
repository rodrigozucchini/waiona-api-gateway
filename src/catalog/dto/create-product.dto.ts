import {
  IsString,
  IsBoolean,
  IsOptional,
  IsEnum,
  IsNumber,
  IsInt,
  Min,
  MaxLength,
  MinLength,
  IsNotEmpty,
} from 'class-validator';
import { Transform } from 'class-transformer';

export enum ProductMeasurementUnit {
  UNIT = 'unit',
  KG = 'kg',
  GRAM = 'gram',
  LITER = 'liter',
  ML = 'ml',
  METER = 'meter',
  CM = 'cm',
  PACK = 'pack',
  BOX = 'box',
  DOZEN = 'dozen',
}

export class CreateProductDto {
  @Transform(({ value }) => value?.toUpperCase().trim())
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(50)
  sku: string;

  @Transform(({ value }) => value?.toUpperCase().trim())
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(150)
  name: string;

  @Transform(({ value }) => value?.trim())
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(255)
  description: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsInt()
  @Min(1)
  categoryId: number;

  @IsEnum(ProductMeasurementUnit)
  measurementUnit: ProductMeasurementUnit;

  @IsOptional()
  @IsNumber()
  @Min(0)
  measurementValue?: number;
}
