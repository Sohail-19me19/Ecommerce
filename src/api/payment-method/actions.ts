"use server";

import { db } from "@/db";
import { withAuth } from "@/helpers";
import { PaymentMethod } from "@prisma/client";

// Get user's payment method
export const getUserPaymentMethodAction = async () =>
  withAuth<undefined, Promise<PaymentMethod | null>>(
    undefined,
    async (_, user) => {
      return await db.paymentMethod.findUnique({
        where: { userId: user.id },
      });
    },
  );

// Delete payment method
export const deletePaymentMethodAction = async () =>
  withAuth<undefined, Promise<PaymentMethod>>(undefined, async (_, user) => {
    return await db.paymentMethod.delete({
      where: { userId: user.id },
    });
  });
