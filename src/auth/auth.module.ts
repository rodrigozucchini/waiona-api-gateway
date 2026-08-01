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
      transport: Transport.NATS,
      options: {
        servers: [configService.get('NATS_SERVERS', { infer: true })!],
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
