import { join } from 'path';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { CategoriesController } from './categories.controller';
import { ProductsController } from './products.controller';
import { CombosController } from './combos.controller';
import { ProductImagesController } from './product-images.controller';
import { ComboImagesController } from './combo-images.controller';
import { TaxesController } from './taxes.controller';
import { ProductTaxesController } from './product-taxes.controller';
import { ProductPricingController } from './product-pricing.controller';
import { ComboPricingController } from './combo-pricing.controller';
import { CalculationController } from './calculation.controller';
import { DiscountsController } from './discounts.controller';
import { DiscountProductTargetsController } from './discount-product-targets.controller';
import { DiscountComboTargetsController } from './discount-combo-targets.controller';
import { PRODUCTS_SERVICE } from './catalog.constants';
import { AuthModule } from '../auth/auth.module';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Env } from '../env.model';

@Module({
  imports: [
    AuthModule,
    ClientsModule.registerAsync([
      {
        name: PRODUCTS_SERVICE,
        inject: [ConfigService],
        useFactory: (configService: ConfigService<Env>) => ({
          transport: Transport.GRPC,
          options: {
            package: 'products',
            protoPath: join(__dirname, 'proto/products.proto'),
            url: configService.get('PRODUCTS_GRPC_URL', { infer: true })!,
            loader: { keepCase: true },
          },
        }),
      },
    ]),
  ],
  controllers: [
    CategoriesController,
    ProductsController,
    CombosController,
    ProductImagesController,
    ComboImagesController,
    TaxesController,
    ProductTaxesController,
    ProductPricingController,
    ComboPricingController,
    CalculationController,
    DiscountsController,
    DiscountProductTargetsController,
    DiscountComboTargetsController,
  ],
  providers: [AuthGuard, RolesGuard],
})
export class CatalogModule {}
