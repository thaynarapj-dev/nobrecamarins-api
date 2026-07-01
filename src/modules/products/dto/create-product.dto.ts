import { z } from "zod";
import { createProductSchema } from "../validators/product.schema";

export type CreateProductDTO = z.infer<typeof createProductSchema>;
