import { z } from "zod";
import { createClientContactSchema } from "../validators/client-contact.schema";

export type CreateClientContactDTO = z.infer<typeof createClientContactSchema>;
