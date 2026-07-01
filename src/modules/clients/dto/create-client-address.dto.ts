import { z } from "zod";
import { createClientAddressSchema } from "../validators/client-address.schema";

export type CreateClientAddressDTO = z.infer<typeof createClientAddressSchema>;
