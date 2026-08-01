import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

import { PRODUCTS_SERVICE } from './catalog.constants';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleType } from '../common/enums/role-type.enum';
import { CreateDiscountProductTargetDto } from './dto/create-discount-product-target.dto';
import { parsePagination } from './pagination.util';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('discounts/:discountId/targets/products')
export class DiscountProductTargetsController {
  constructor(
    @Inject(PRODUCTS_SERVICE) private readonly productsClient: ClientProxy,
  ) {}

  @Get()
  findAll(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.productsClient.send('discount-product-targets.findByDiscount', {
      discountId,
      ...parsePagination(page, limit),
    });
  }

  @Post()
  create(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Body() dto: CreateDiscountProductTargetDto,
  ) {
    return this.productsClient.send('discount-product-targets.create', {
      discountId,
      ...dto,
    });
  }

  @Delete(':productId')
  @HttpCode(HttpStatus.OK)
  delete(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    return this.productsClient.send('discount-product-targets.delete', {
      discountId,
      productId,
    });
  }
}
