import { z } from 'zod';

export const emailFormSchema = z.object({
  name: z
    .string({ required_error: "O nome é obrigatório." })
    .min(3, { message: "Deve ter no mínimo 3 caracteres." })
    .max(50, { message: "Deve ter no máximo 50 caracteres." }),
  email: z
    .string({ required_error: "O email é obrigatório." })
    .email({ message: "Email inválido." }),
  message: z
    .string({ required_error: "A mensagem é obrigatória." })
    .min(10, { message: "Deve ter no mínimo 10 caracteres." })
    .max(1000, { message: "Deve ter no máximo 1000 caracteres." }),
});

export type EmailFormSchema = z.infer<typeof emailFormSchema>;