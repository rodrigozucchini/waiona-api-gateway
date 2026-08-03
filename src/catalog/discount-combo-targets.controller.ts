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
import { CreateDiscountComboTargetDto } from './dto/create-discount-combo-target.dto';
import { parsePagination } from './pagination.util';
import { ProductsServiceClient } from './interfaces/products-service.interface';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('discounts/:discountId/targets/combos')
export class DiscountComboTargetsController implements OnModuleInit {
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
    return this.productsService.discountComboTargetsFindByDiscount({
      discountId,
      ...parsePagination(page, limit),
    });
  }

  @Post()
  create(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Body() dto: CreateDiscountComboTargetDto,
  ) {
    return this.productsService.discountComboTargetsCreate({
      discountId,
      ...dto,
    });
  }

  @Delete(':comboId')
  @HttpCode(HttpStatus.OK)
  delete(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Param('comboId', ParseIntPipe) comboId: number,
  ) {
    return this.productsService.discountComboTargetsDelete({
      discountId,
      comboId,
    });
  }
}
