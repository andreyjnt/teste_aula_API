import { Controller, Get } from '@nestjs/common';

@Controller('admin')
export class AdminController {

  @Get()
  inicio() {
    return {
      message: 'Área do supervisor'
    };
  }

  @Get('relatorio')
  relatorio() {
    return {
      message: 'Relatório administrativo'
    };
  }
}