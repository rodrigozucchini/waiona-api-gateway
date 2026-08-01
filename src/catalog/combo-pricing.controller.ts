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
  Patch,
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
import { CreateComboPricingDto } from './dto/create-combo-pricing.dto';
import { UpdateComboPricingDto } from './dto/update-combo-pricing.dto';
import { parsePagination } from './pagination.util';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('combo-pricing')
export class ComboPricingController {
  constructor(
    @Inject(PRODUCTS_SERVICE) private readonly productsClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: CreateComboPricingDto) {
    return this.productsClient.send('combo-pricing.create', dto);
  }

  @Get()
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.productsClient.send(
      'combo-pricing.findAll',
      parsePagination(page, limit),
    );
  }

  @Get('combo/:comboId')
  findByCombo(@Param('comboId', ParseIntPipe) comboId: number) {
    return this.productsClient.send('combo-pricing.findByCombo', { comboId });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsClient.send('combo-pricing.findOne', { id });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateComboPricingDto,
  ) {
    return this.productsClient.send('combo-pricing.update', { id, ...dto });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.productsClient.send('combo-pricing.delete', { id });
  }
}
