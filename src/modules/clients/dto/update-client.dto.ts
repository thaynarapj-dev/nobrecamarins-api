import { z } from "zod";
import { updateClientSchema } from "../validators/client.schema";

export type UpdateClientDTO = z.infer<typeof updateClientSchema>;