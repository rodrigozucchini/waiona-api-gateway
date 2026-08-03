import { join } from 'path';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { AuthController } from './auth.controller';
import { AuthGuard } from './guards/auth.guard';
import { AUTH_SERVICE } from './auth.constants';
import { Env } from '../env.model';

const authClient = ClientsModule.registerAsync([
  {
    name: AUTH_SERVICE,
    inject: [ConfigService],
    useFactory: (configService: ConfigService<Env>) => ({
      transport: Transport.GRPC,
      options: {
        package: 'auth',
        protoPath: join(__dirname, 'proto/auth.proto'),
        url: configService.get('AUTH_GRPC_URL', { infer: true })!,
        loader: { keepCase: true },
      },
    }),
  },
]);

@Module({
  imports: [authClient],
  controllers: [AuthController],
  providers: [AuthGuard],
  exports: [AuthGuard, authClient],
})
export class AuthModule {}
