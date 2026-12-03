import {
  Controller,
  Get,
  Param,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

@Controller('produtos')
export class ProdutosController {
  private produtos = [
    { id: 1, nome: 'Notebook', preco: 3500 },
    { id: 2, nome: 'Mouse', preco: 80 },
    { id: 3, nome: 'Teclado', preco: 150 },
  ];

  @Get()
  listar() {
    return this.produtos;
  }

  @Get(':id')
  buscar(@Param('id') id: string) {
    const num = Number(id);

    if (!Number.isInteger(num)) {
      throw new BadRequestException(
        'O ID fornecido deve ser do tipo inteiro',
      );
    }

    const produto = this.produtos.find((p) => p.id === num);

    if (!produto) {
      throw new NotFoundException(
        `Produto ${num} não encontrado`,
      );
    }

    return produto;
  }
}