import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  OnModuleInit,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';

import { PRODUCTS_SERVICE } from './catalog.constants';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleType } from '../common/enums/role-type.enum';
import { CreateDiscountProductTargetDto } from './dto/create-discount-product-target.dto';
import { parsePagination } from './pagination.util';
import { ProductsServiceClient } from './interfaces/products-service.interface';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('discounts/:discountId/targets/products')
export class DiscountProductTargetsController implements OnModuleInit {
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

  @Get()
  findAll(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.productsService.discountProductTargetsFindByDiscount({
      discountId,
      ...parsePagination(page, limit),
    });
  }

  @Post()
  create(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Body() dto: CreateDiscountProductTargetDto,
  ) {
    return this.productsService.discountProductTargetsCreate({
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
    return this.productsService.discountProductTargetsDelete({
      discountId,
      productId,
    });
  }
}
