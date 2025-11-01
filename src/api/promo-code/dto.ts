import { z } from "zod";

export const validatePromoCodeSchema = z.object({
  code: z.string().min(1, "Promo code is required"),
  subtotal: z.number().positive("Subtotal must be positive"),
});

export type ValidatePromoCodeInput = z.infer<typeof validatePromoCodeSchema>;
