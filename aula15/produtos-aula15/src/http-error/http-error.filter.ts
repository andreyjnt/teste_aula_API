import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpErrorFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    const status = exception.getStatus();
    const corpo = exception.getResponse();

    res.status(status).json({
      statusCode: status,
      message:
        typeof corpo === 'object' && corpo !== null && 'message' in corpo
          ? corpo.message
          : corpo,
      timestamp: new Date().toISOString(),
      path: req.url,
    });
  }
}