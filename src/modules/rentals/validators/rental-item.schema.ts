import { z } from "zod";

const decimalSchema = z.union([
  z.number().nonnegative(),
  z.string().min(1, "Valor é obrigatório"),
]);

export const createRentalItemSchema = z.object({
  rentalId: z.string().uuid("ID do aluguel inválido"),
  productId: z.string().uuid("ID do produto inválido"),
  quantity: z.number().int().positive().optional(),
  unitPrice: decimalSchema,
}).strict();

export const updateRentalItemSchema = createRentalItemSchema
  .omit({ rentalId: true, productId: true })
  .partial();
