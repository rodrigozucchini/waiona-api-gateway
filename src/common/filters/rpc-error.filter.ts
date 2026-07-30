import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class RpcErrorFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof HttpException) {
      response.status(exception.getStatus()).json(exception.getResponse());
      return;
    }

    // Errores que vienen de los microservicios vía NATS: RpcException({status, message})
    if (typeof exception?.status === 'number') {
      response
        .status(exception.status)
        .json({ message: exception.message ?? 'Error' });
      return;
    }

    response.status(500).json({ message: 'Internal server error' });
  }
}
