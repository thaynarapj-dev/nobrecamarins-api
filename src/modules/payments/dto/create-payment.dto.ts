import { z } from "zod";
import { createPaymentSchema } from "../validators/payment.schema";

export type CreatePaymentDTO = z.infer<typeof createPaymentSchema>;
