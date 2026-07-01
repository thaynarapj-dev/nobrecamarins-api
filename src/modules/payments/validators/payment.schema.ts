import { z } from "zod";

const decimalSchema = z.union([
  z.number().nonnegative(),
  z.string().min(1, "Valor é obrigatório"),
]);

export const paymentMethodSchema = z.enum([
  "PIX",
  "CASH",
  "CREDIT_CARD",
  "DEBIT_CARD",
  "BANK_TRANSFER",
]);

export const createPaymentSchema = z.object({
  rentalId: z.string().uuid("ID do aluguel inválido"),
  amount: decimalSchema,
  method: paymentMethodSchema,
  paidAt: z.coerce.date().optional(),
  notes: z.string().optional(),
}).strict();

export const updatePaymentSchema = createPaymentSchema
  .omit({ rentalId: true })
  .partial();
