import { z } from "zod";

export const clientDocumentTypeSchema = z.enum([
  "CPF",
  "CNPJ",
  "STATE_REGISTRATION",
  "MUNICIPAL_REGISTRATION",
  "ID_CARD",
  "DRIVER_LICENSE",
  "ADDRESS_PROOF",
  "COMPANY_REGISTRATION",
  "OTHER",
]);

export const createClientDocumentSchema = z.object({
  clientId: z.string().uuid("ID do cliente inválido"),
  type: clientDocumentTypeSchema,
  fileUrl: z.string().url("URL do arquivo inválida"),
  fileName: z.string().optional(),
  mimeType: z.string().optional(),
  size: z.number().int().nonnegative().optional(),
  notes: z.string().optional(),
}).strict();

export const createNestedClientDocumentSchema = createClientDocumentSchema.omit({
  clientId: true,
});

export const updateClientDocumentSchema = createClientDocumentSchema
  .omit({ clientId: true })
  .partial();
