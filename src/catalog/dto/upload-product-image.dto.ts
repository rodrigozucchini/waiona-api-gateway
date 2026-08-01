import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UploadProductImageDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  productId: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  position: number;
}
