import { z } from "zod";

export const clientAddressTypeSchema = z.enum([
  "PRIMARY",
  "BILLING",
  "DELIVERY",
  "OTHER",
]);

export const createClientAddressSchema = z.object({
  clientId: z.string().uuid("ID do cliente inválido"),
  type: clientAddressTypeSchema.optional(),
  street: z.string().optional(),
  number: z.string().optional(),
  complement: z.string().optional(),
  neighborhood: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  notes: z.string().optional(),
  isPrimary: z.boolean().optional(),
}).strict();

export const createNestedClientAddressSchema = createClientAddressSchema.omit({
  clientId: true,
});

export const updateClientAddressSchema = createClientAddressSchema
  .omit({ clientId: true })
  .partial();
