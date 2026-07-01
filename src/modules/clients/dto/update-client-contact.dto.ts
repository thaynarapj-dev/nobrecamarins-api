import { z } from "zod";
import { updateClientContactSchema } from "../validators/client-contact.schema";

export type UpdateClientContactDTO = z.infer<typeof updateClientContactSchema>;
