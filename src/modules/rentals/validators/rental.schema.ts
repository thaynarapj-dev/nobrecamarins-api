import { z } from "zod";

const decimalSchema = z.union([
  z.number().nonnegative(),
  z.string().min(1, "Valor é obrigatório"),
]);

export const rentalStatusSchema = z.enum([
  "QUOTE",
  "RESERVED",
  "IN_PROGRESS",
  "FINISHED",
  "CANCELED",
]);

export const createRentalSchema = z.object({
  clientId: z.string().uuid("ID do cliente inválido"),
  eventDate: z.coerce.date().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  status: rentalStatusSchema.optional(),
  totalAmount: decimalSchema.optional(),
  notes: z.string().optional(),
}).strict();

export const updateRentalSchema = createRentalSchema
  .omit({ clientId: true })
  .partial();
