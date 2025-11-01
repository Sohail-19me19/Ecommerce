"use server";

import { db } from "@/db";

import { validatePromoCodeSchema } from "./dto";
import { withAuth } from "@/helpers";

export async function validatePromoCodeAction(code: string, subtotal: number) {
  return withAuth({ code, subtotal }, async (args) => {
    try {
      const validatedData = validatePromoCodeSchema.parse({
        code: args.code,
        subtotal: args.subtotal,
      });

      const promoCode = await db.promoCode.findUnique({
        where: { code: validatedData.code.toUpperCase() },
      });

      if (!promoCode) {
        return { success: false, error: "Invalid promo code" };
      }

      if (!promoCode.isActive) {
        return { success: false, error: "This promo code is no longer active" };
      }

      const now = new Date();
      if (promoCode.validUntil && promoCode.validUntil < now) {
        return { success: false, error: "This promo code has expired" };
      }

      if (promoCode.validFrom > now) {
        return { success: false, error: "This promo code is not yet valid" };
      }

      if (promoCode.usageLimit && promoCode.usedCount >= promoCode.usageLimit) {
        return {
          success: false,
          error: "This promo code has reached its usage limit",
        };
      }

      if (
        promoCode.minPurchase &&
        validatedData.subtotal < promoCode.minPurchase
      ) {
        return {
          success: false,
          error: `Minimum purchase of $${promoCode.minPurchase} required`,
        };
      }

      let discountAmount = 0;
      if (promoCode.discountType === "percentage") {
        discountAmount =
          (validatedData.subtotal * promoCode.discountValue) / 100;
        if (promoCode.maxDiscount && discountAmount > promoCode.maxDiscount) {
          discountAmount = promoCode.maxDiscount;
        }
      } else if (promoCode.discountType === "fixed") {
        discountAmount = promoCode.discountValue;
      }

      discountAmount = Math.min(discountAmount, validatedData.subtotal);

      return {
        success: true,
        promoCode: {
          id: promoCode.id,
          code: promoCode.code,
          discountAmount: Number(discountAmount.toFixed(2)),
          discountType: promoCode.discountType,
        },
      };
    } catch (error: any) {
      console.error("Error validating promo code:", error);
      return {
        success: false,
        error: error.message || "Failed to validate promo code",
      };
    }
  });
}

export async function incrementPromoCodeUsageAction(promoCodeId: string) {
  return withAuth({ promoCodeId }, async (args) => {
    try {
      await db.promoCode.update({
        where: { id: args.promoCodeId },
        data: {
          usedCount: {
            increment: 1,
          },
        },
      });
      return { success: true };
    } catch (error: any) {
      console.error("Error incrementing promo code usage:", error);
      return { success: false, error: error.message };
    }
  });
}

export async function getUserPromoCodesAction() {
  return withAuth({}, async () => {
    try {
      const promoCodes = await db.promoCode.findMany({
        where: {
          isActive: true,
          validUntil: {
            gte: new Date(),
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return { success: true, promoCodes };
    } catch (error: any) {
      console.error("Error fetching promo codes:", error);
      return { success: false, error: error.message, promoCodes: [] };
    }
  });
}
