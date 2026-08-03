import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Inject,
  OnModuleInit,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';

import { PRODUCTS_SERVICE } from './catalog.constants';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleType } from '../common/enums/role-type.enum';
import { CalculatePreviewDto } from './dto/calculate-preview.dto';
import { ProductsServiceClient } from './interfaces/products-service.interface';

@UseGuards(AuthGuard, RolesGuard)
@Controller('pricing/calculate')
export class CalculationController implements OnModuleInit {
  private productsService: ProductsServiceClient;

  constructor(
    @Inject(PRODUCTS_SERVICE) private readonly productsClient: ClientGrpc,
  ) {}

  onModuleInit() {
    this.productsService =
      this.productsClient.getService<ProductsServiceClient>(
        'ProductsService',
      );
  }

  @Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
  @Post('preview')
  @HttpCode(HttpStatus.OK)
  preview(@Body() dto: CalculatePreviewDto) {
    return this.productsService.pricingCalculatePreview(dto);
  }

  @Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN, RoleType.CLIENT)
  @Post('product/:productId')
  @HttpCode(HttpStatus.OK)
  calculateProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.productsService.pricingCalculateProduct({ productId });
  }

  @Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN, RoleType.CLIENT)
  @Post('combo/:comboId')
  @HttpCode(HttpStatus.OK)
  calculateCombo(@Param('comboId', ParseIntPipe) comboId: number) {
    return this.productsService.pricingCalculateCombo({ comboId });
  }
}
