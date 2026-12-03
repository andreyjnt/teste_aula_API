import { z } from 'zod';

export const funcionarioSchema = z.object({
  nome: z.string().min(3, 'mínimo 3 letras'),

  email: z.string().email('e-mail inválido'),

  idade: z.number()
    .int()
    .min(18, 'mínimo 18')
    .max(65, 'máximo 65'),

  departamento: z.enum(['TI', 'RH', 'Vendas']),
});

export type CreateFuncionarioDto = z.infer<
  typeof funcionarioSchema
>;