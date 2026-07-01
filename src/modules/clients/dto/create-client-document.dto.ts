import { z } from "zod";
import { createClientDocumentSchema } from "../validators/client-document.schema";

export type CreateClientDocumentDTO = z.infer<typeof createClientDocumentSchema>;
