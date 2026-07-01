import { z } from "zod";
import { updatePaymentSchema } from "../validators/payment.schema";

export type UpdatePaymentDTO = z.infer<typeof updatePaymentSchema>;
