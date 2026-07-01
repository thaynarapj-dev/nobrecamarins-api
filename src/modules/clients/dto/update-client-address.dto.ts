import { z } from "zod";
import { updateClientAddressSchema } from "../validators/client-address.schema";

export type UpdateClientAddressDTO = z.infer<typeof updateClientAddressSchema>;
