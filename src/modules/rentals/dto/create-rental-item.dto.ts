import { z } from "zod";
import { createRentalItemSchema } from "../validators/rental-item.schema";

export type CreateRentalItemDTO = z.infer<typeof createRentalItemSchema>;
