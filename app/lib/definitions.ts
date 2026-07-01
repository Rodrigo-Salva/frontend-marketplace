import * as z from 'zod';

export const LoginFormSchema = z.object({
    email: z.email({ error: 'Ingresa un email válido.' }).trim(),
    password: z.string().min(1, { error: 'La contraseña es requerida.' }),
});

export const RegisterFormSchema = z
    .object({
        name: z.string().min(2, { error: 'El nombre debe tener al menos 2 caracteres.' }).trim(),
        email: z.email({ error: 'Ingresa un email válido.' }).trim(),
        password: z.string().min(8, { error: 'La contraseña debe tener al menos 8 caracteres.' }),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        error: 'Las contraseñas no coinciden.',
        path: ['confirmPassword'],
    });

export type FormState =
    | {
          errors?: {
              name?: string[];
              email?: string[];
              password?: string[];
              confirmPassword?: string[];
          };
          message?: string;
      }
    | undefined;
