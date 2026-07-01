import { z } from "zod";
import { updateRentalSchema } from "../validators/rental.schema";

export type UpdateRentalDTO = z.infer<typeof updateRentalSchema>;
