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
import { CreateDiscountComboTargetDto } from './dto/create-discount-combo-target.dto';
import { parsePagination } from './pagination.util';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('discounts/:discountId/targets/combos')
export class DiscountComboTargetsController {
  constructor(
    @Inject(PRODUCTS_SERVICE) private readonly productsClient: ClientProxy,
  ) {}

  @Get()
  findAll(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.productsClient.send('discount-combo-targets.findByDiscount', {
      discountId,
      ...parsePagination(page, limit),
    });
  }

  @Post()
  create(
    @Param('discountId', ParseIntPipe) discountId: number,
    @Body() dto: CreateDiscountComboTargetDto,
  ) {
    return this.productsClient.send('discount-combo-targets.create', {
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
    return this.productsClient.send('discount-combo-targets.delete', {
      discountId,
      comboId,
    });
  }
}
