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
  Patch,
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
import { CreateComboDto } from './dto/create-combo.dto';
import { UpdateComboDto } from './dto/update-combo.dto';
import { parsePagination } from './pagination.util';
import { ProductsServiceClient } from './interfaces/products-service.interface';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('combos')
export class CombosController implements OnModuleInit {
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
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.productsService.combosFindAll(parsePagination(page, limit));
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.combosFindOne({ id });
  }

  @Post()
  create(@Body() dto: CreateComboDto) {
    return this.productsService.combosCreate(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateComboDto) {
    const { items, ...rest } = dto;
    return this.productsService.combosUpdate({
      id,
      ...rest,
      items: items ? { items } : undefined,
    });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.combosDelete({ id });
  }
}
