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
import { CreateComboPricingDto } from './dto/create-combo-pricing.dto';
import { UpdateComboPricingDto } from './dto/update-combo-pricing.dto';
import { parsePagination } from './pagination.util';
import { ProductsServiceClient } from './interfaces/products-service.interface';

@Roles(RoleType.SUPER_ADMIN, RoleType.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('combo-pricing')
export class ComboPricingController implements OnModuleInit {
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

  @Post()
  create(@Body() dto: CreateComboPricingDto) {
    return this.productsService.comboPricingCreate(dto);
  }

  @Get()
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.productsService.comboPricingFindAll(
      parsePagination(page, limit),
    );
  }

  @Get('combo/:comboId')
  findByCombo(@Param('comboId', ParseIntPipe) comboId: number) {
    return this.productsService.comboPricingFindByCombo({ comboId });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.comboPricingFindOne({ id });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateComboPricingDto,
  ) {
    return this.productsService.comboPricingUpdate({ id, ...dto });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.comboPricingDelete({ id });
  }
}
