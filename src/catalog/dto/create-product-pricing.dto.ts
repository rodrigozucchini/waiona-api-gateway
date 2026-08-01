import { IsInt, IsEnum, IsNumber, Min } from 'class-validator';

export enum CurrencyCode {
  ARS = 'ARS',
}

export class CreateProductPricingDto {
  @IsInt()
  @Min(1)
  productId: number;

  @IsEnum(CurrencyCode)
  currency: CurrencyCode;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  unitPrice: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  salePrice: number;
}
