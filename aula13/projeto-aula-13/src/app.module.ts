import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AdminController } from './admin/admin.controller.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';
import { SupervisorMiddleware } from './supervisor/supervisor.middleware.js';

@Module({
  controllers: [AppController, AdminController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');

    consumer.apply(SupervisorMiddleware).forRoutes(AdminController);
  }
}