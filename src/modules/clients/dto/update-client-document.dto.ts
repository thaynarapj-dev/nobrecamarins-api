import { z } from "zod";
import { updateClientDocumentSchema } from "../validators/client-document.schema";

export type UpdateClientDocumentDTO = z.infer<typeof updateClientDocumentSchema>;
