"use server";

import { withAuth } from "@/helpers";
import { db } from "@/db";
import { AddCartInput, CartWithProduct, UpdateCartInput } from "./dto";
import { Cart } from "@prisma/client";

export const addToCartAction = async (data: AddCartInput) =>
  withAuth<AddCartInput, Promise<{ success: true }>>(
    data,
    async (args, user) => {
      const existing = await db.cart.findUnique({
        where: {
          userId_productId_size_color: {
            userId: user.id,
            productId: args.productId,
            color: args.color,
            size: args.size,
          },
        },
      });

      if (existing) {
        await db.cart.update({
          where: {
            id: existing.id,
          },
          data: {
            quantity: existing.quantity + args.quantity,
            isNotification: true,
          },
        });
      } else {
        await db.cart.create({
          data: {
            userId: user.id,
            productId: args.productId,
            quantity: args.quantity,
            color: args.color,
            size: args.size,
          },
        });
      }

      return { success: true };
    },
  );

export const getCartAction = async () =>
  withAuth<undefined, Promise<CartWithProduct[]>>(
    undefined,
    async (_, user) => {
      return await db.cart.findMany({
        where: { userId: user.id },
        include: { product: true, user: true },
        orderBy: { createdAt: "desc" },
      });
    },
  );

export const updateCartQuantityAction = async (data: UpdateCartInput) =>
  withAuth<UpdateCartInput, Promise<Cart>>(data, async (args, user) => {
    const existing = await db.cart.findFirst({
      where: { id: args.id, userId: user.id },
    });

    if (!existing) throw new Error("Cart item not found");

    return await db.cart.update({
      where: { id: args.id },
      data: { quantity: args.quantity },
    });
  });

export const removeFromCartAction = async (id: number) =>
  withAuth<number, Promise<Cart>>(id, async (cartId, user) => {
    const item = await db.cart.findFirst({
      where: { id: cartId, userId: user.id },
    });

    if (!item) throw new Error("Item not found or unauthorized");

    return await db.cart.delete({ where: { id: cartId } });
  });

export const clearCartNotificationsAction = async () =>
  withAuth<undefined, Promise<{ success: true }>>(
    undefined,
    async (_, user) => {
      await db.cart.updateMany({
        where: { userId: user.id },
        data: { isNotification: false },
      });
      return { success: true };
    },
  );
