import { z } from "zod";
import { updateProductSchema } from "../validators/product.schema";

export type UpdateProductDTO = z.infer<typeof updateProductSchema>;
