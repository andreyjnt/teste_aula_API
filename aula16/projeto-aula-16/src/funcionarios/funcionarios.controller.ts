import {
  Controller,
  Post,
  Body,
  UsePipes,
} from '@nestjs/common';

import { ZodValidationPipe } from '../zod-validation.pipe.js';
import { funcionarioSchema } from '../schemas/funcionario.schema.js';

@Controller('funcionarios')
export class FuncionariosController {

  @Post()
  @UsePipes(new ZodValidationPipe(funcionarioSchema))
  criar(@Body() dados: any) {
    return {
      mensagem: 'Funcionário cadastrado com sucesso!',
      funcionario: dados,
    };
  }
}