import { z } from "zod";

const decimalSchema = z.union([
  z.number().nonnegative(),
  z.string().min(1, "Valor é obrigatório"),
]);

export const createProductSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().optional(),
  dailyPrice: decimalSchema.optional(),
  active: z.boolean().optional(),
}).strict();

export const updateProductSchema = createProductSchema.partial();
