import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { status as GrpcStatus } from '@grpc/grpc-js';
import type { Response } from 'express';

// Errores gRPC nativos (auth-ms caído, timeout, etc.) que nunca pasaron por
// el GrpcExceptionFilter de auth-ms, así que no traen la convención "status|message".
const GRPC_STATUS_TO_HTTP: Record<number, number> = {
  [GrpcStatus.INVALID_ARGUMENT]: 400,
  [GrpcStatus.UNAUTHENTICATED]: 401,
  [GrpcStatus.PERMISSION_DENIED]: 403,
  [GrpcStatus.NOT_FOUND]: 404,
  [GrpcStatus.ALREADY_EXISTS]: 409,
  [GrpcStatus.FAILED_PRECONDITION]: 409,
  [GrpcStatus.RESOURCE_EXHAUSTED]: 429,
  [GrpcStatus.UNIMPLEMENTED]: 501,
  [GrpcStatus.UNAVAILABLE]: 503,
  [GrpcStatus.DEADLINE_EXCEEDED]: 504,
};

@Catch()
export class RpcErrorFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof HttpException) {
      response.status(exception.getStatus()).json(exception.getResponse());
      return;
    }

    // Errores de auth-ms vía gRPC: el GrpcExceptionFilter del lado servidor
    // codifica el status HTTP original en `details` como "status|message"
    // (gRPC no tiene un código canónico que mapee 1:1 a los status HTTP que
    // usa RpcException en el resto del sistema).
    if (typeof exception?.code === 'number') {
      const details: string | undefined = exception.details;
      const [rawStatus, ...rest] = details?.split('|') ?? [];
      const parsedStatus = Number(rawStatus);

      if (!Number.isNaN(parsedStatus) && rest.length > 0) {
        response.status(parsedStatus).json({ message: rest.join('|') });
        return;
      }

      // Error gRPC nativo (no vino de un RpcException en auth-ms): mapear
      // por código canónico.
      response
        .status(GRPC_STATUS_TO_HTTP[exception.code] ?? 500)
        .json({ message: exception.details ?? exception.message ?? 'Error' });
      return;
    }

    // Compat: si algún otro servicio interno sigue respondiendo por NATS
    // con RpcException({status, message}) directo.
    if (typeof exception?.status === 'number') {
      response
        .status(exception.status)
        .json({ message: exception.message ?? 'Error' });
      return;
    }

    response.status(500).json({ message: 'Internal server error' });
  }
}
