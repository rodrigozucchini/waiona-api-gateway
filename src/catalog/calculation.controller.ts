import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

import { PRODUCTS_SERVICE } from './catalog.constants';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleType } from '../common/enums/role-type.enum';
import { CalculatePreviewDto } from './dto/calculate-preview.dto';

@UseGuards(AuthGuard, RolesGuard)
@Controller('pricing/calculate')
export class CalculationController {
  constructor(
    @Inject(PRODUCTS_SERVICE) private readonly productsClient: ClientProxy,
  ) {}

  @Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
  @Post('preview')
  @HttpCode(HttpStatus.OK)
  preview(@Body() dto: CalculatePreviewDto) {
    return this.productsClient.send('pricing.calculate.preview', dto);
  }

  @Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN, RoleType.CLIENT)
  @Post('product/:productId')
  @HttpCode(HttpStatus.OK)
  calculateProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.productsClient.send('pricing.calculate.product', {
      productId,
    });
  }

  @Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN, RoleType.CLIENT)
  @Post('combo/:comboId')
  @HttpCode(HttpStatus.OK)
  calculateCombo(@Param('comboId', ParseIntPipe) comboId: number) {
    return this.productsClient.send('pricing.calculate.combo', { comboId });
  }
}
