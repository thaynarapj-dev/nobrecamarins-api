import { z } from "zod";

export const clientContactTypeSchema = z.enum([
  "PRIMARY",
  "BILLING",
  "DELIVERY",
  "OTHER",
]);

export const createClientContactSchema = z.object({
  clientId: z.string().uuid("ID do cliente inválido"),
  type: clientContactTypeSchema.optional(),
  name: z.string().optional(),
  jobTitle: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("E-mail inválido").optional(),
  notes: z.string().optional(),
  isPrimary: z.boolean().optional(),
}).strict();

export const createNestedClientContactSchema = createClientContactSchema.omit({
  clientId: true,
});

export const updateClientContactSchema = createClientContactSchema
  .omit({ clientId: true })
  .partial();
