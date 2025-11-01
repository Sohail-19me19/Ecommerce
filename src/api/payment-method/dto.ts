import { z } from "zod";

// Schema for payment method (read-only, populated by Stripe)
export const PaymentMethodSchema = z.object({
  stripeCustomerId: z.string().optional().nullable(),
  cardLast4: z
    .string()
    .length(4, "Card last 4 digits must be exactly 4 characters")
    .regex(/^\d{4}$/, "Card last 4 must be numeric")
    .optional()
    .nullable(),
  cardBrand: z
    .enum([
      "visa",
      "mastercard",
      "amex",
      "discover",
      "diners",
      "jcb",
      "unionpay",
      "unknown",
    ])
    .optional()
    .nullable(),
});

export type PaymentMethodInput = z.infer<typeof PaymentMethodSchema>;

// For display purposes
export const CARD_BRANDS: Record<string, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "American Express",
  discover: "Discover",
  diners: "Diners Club",
  jcb: "JCB",
  unionpay: "UnionPay",
  unknown: "Unknown",
};
