import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UploadComboImageDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  comboId: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  position: number;
}
