import { z } from "zod";
import { createNestedClientAddressSchema } from "./client-address.schema";
import { createNestedClientContactSchema } from "./client-contact.schema";
import { createNestedClientDocumentSchema } from "./client-document.schema";

export const createClientSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  clientType: z.enum(["INDIVIDUAL", "COMPANY"]),
  tradeName: z.string().optional(),
  documentNumber: z.string().optional(),
  stateRegistration: z.string().optional(),
  municipalRegistration: z.string().optional(),
  notes: z.string().optional(),
  contacts: z.array(createNestedClientContactSchema).optional(),
  addresses: z.array(createNestedClientAddressSchema).optional(),
  documents: z.array(createNestedClientDocumentSchema).optional(),
}).strict();

export const updateClientSchema = createClientSchema
  .omit({ contacts: true, addresses: true, documents: true })
  .partial();
