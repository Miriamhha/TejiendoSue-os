import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';

export const server = {
  contacto: defineAction({
    accept: 'form',

    input: z.object({
      nombre: z.string()
        .min(3, 'El nombre debe tener al menos 3 caracteres'),

      email: z.string()
        .email('Ingresa un correo electrónico válido'),

      mensaje: z.string()
        .min(10, 'El mensaje debe tener al menos 10 caracteres'),
    }),

    handler: async (datos) => {
      console.log('Nuevo mensaje de contacto:', datos);

      return {
        success: true,
        mensaje: 'Tu consulta fue recibida correctamente.',
      };
    },
  }),
};
