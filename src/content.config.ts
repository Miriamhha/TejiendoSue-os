import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const productos = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/productos",
  }),

  schema: ({ image }) =>
    z.object({
      id: z.number(),
      nombre: z.string(),
      categoria: z.string(),
      descripcion: z.string(),
      precio: z.number(),
      imagen: image(),
      nuevo: z.boolean().default(false),
      disponible: z.boolean().default(true),
    }),
});

export const collections = {
  productos,
};