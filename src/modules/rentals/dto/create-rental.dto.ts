import { z } from "zod";
import { createRentalSchema } from "../validators/rental.schema";

export type CreateRentalDTO = z.infer<typeof createRentalSchema>;
