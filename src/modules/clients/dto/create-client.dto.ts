import { z } from "zod";
import { createClientSchema } from "../validators/client.schema";

export type CreateClientDTO = z.infer<typeof createClientSchema>;