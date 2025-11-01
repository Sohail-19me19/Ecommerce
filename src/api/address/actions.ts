"use server";

import { db } from "@/db";
import { withAuth } from "@/helpers";
import { AddressInput } from "./dto";
import { Address } from "@prisma/client";

// Get user's address
export const getUserAddressAction = async () =>
  withAuth<undefined, Promise<Address | null>>(undefined, async (_, user) => {
    return await db.address.findUnique({
      where: { userId: user.id },
    });
  });

// Create or update address
export const saveAddressAction = async (data: AddressInput) =>
  withAuth<AddressInput, Promise<Address>>(data, async (args, user) => {
    const existing = await db.address.findUnique({
      where: { userId: user.id },
    });

    if (existing) {
      // Update existing address
      return await db.address.update({
        where: { userId: user.id },
        data: args,
      });
    } else {
      // Create new address
      return await db.address.create({
        data: {
          ...args,
          userId: user.id,
        },
      });
    }
  });

// Delete address
export const deleteAddressAction = async () =>
  withAuth<undefined, Promise<Address>>(undefined, async (_, user) => {
    return await db.address.delete({
      where: { userId: user.id },
    });
  });
