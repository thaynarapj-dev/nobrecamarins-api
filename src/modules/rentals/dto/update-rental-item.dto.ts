import { z } from "zod";
import { updateRentalItemSchema } from "../validators/rental-item.schema";

export type UpdateRentalItemDTO = z.infer<typeof updateRentalItemSchema>;
