"use server";

import { db } from "@/db";
import { withAuth } from "@/helpers";

// Create purchase records and update product sellCount
export const createPurchaseFromCartAction = async (
  userId: string,
  stripeSessionId: string,
) => {
  try {
    console.log("📥 Starting purchase creation for user:", userId);
    console.log("🔑 Session ID:", stripeSessionId);

    // Check if this session was already processed (prevent duplicates)
    const existingPurchase = await db.purchaseProduct.findFirst({
      where: { stripeSessionId },
    });

    if (existingPurchase) {
      console.log("⚠️ Session already processed, skipping duplicate");
      return { success: true, purchases: [], message: "Already processed" };
    }

    // Get user's cart items
    const cartItems = await db.cart.findMany({
      where: { userId },
      include: { product: true },
    });

    console.log("🛒 Cart items found:", cartItems.length);

    if (!cartItems.length) {
      console.log("⚠️ Cart is empty for user:", userId);
      throw new Error("Cart is empty");
    }

    // Log cart items for debugging
    cartItems.forEach((item, index) => {
      console.log(`📦 Item ${index + 1}:`, {
        productId: item.productId,
        title: item.product.title,
        quantity: item.quantity,
        price: item.product.price,
      });
    });

    // Use transaction to ensure data consistency
    const result = await db.$transaction(async (tx) => {
      console.log("🔄 Starting database transaction...");

      // Create purchase records for each cart item
      const purchases = await Promise.all(
        cartItems.map(async (item, index) => {
          console.log(
            `✍️ Creating purchase record ${index + 1}/${cartItems.length}`,
          );
          return tx.purchaseProduct.create({
            data: {
              userId,
              productId: item.productId,
              quantity: item.quantity,
              size: item.size,
              color: item.color,
              price: item.product.price,
              stripeSessionId,
            },
          });
        }),
      );

      console.log("✅ Created", purchases.length, "purchase records");

      // Update sellCount for each product
      const updatePromises = cartItems.map(async (item) => {
        console.log(
          `📈 Updating sellCount for product ${item.productId} (+${item.quantity})`,
        );
        return tx.product.update({
          where: { id: item.productId },
          data: {
            sellcount: {
              increment: item.quantity,
            },
          },
        });
      });

      await Promise.all(updatePromises);
      console.log("✅ Updated sellCount for all products");

      // Clear user's cart
      console.log("🗑️ Clearing cart for user:", userId);
      const deletedCart = await tx.cart.deleteMany({
        where: { userId },
      });

      console.log("✅ Cleared", deletedCart.count, "items from cart");

      return purchases;
    });

    console.log("🎉 Transaction completed successfully!");
    console.log("📊 Summary:");
    console.log("  - Purchases created:", result.length);
    console.log("  - Products updated:", cartItems.length);
    console.log("  - Cart cleared: ✅");

    return { success: true, purchases: result };
  } catch (error: any) {
    console.error("❌ Purchase creation failed:", error);
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Stack trace:", error.stack);

    // Re-throw to let webhook handler know there was an error
    throw error;
  }
};

// Get user's purchase history
export const getUserPurchasesAction = async () =>
  withAuth<undefined, Promise<any>>(undefined, async (_, user) => {
    return await db.purchaseProduct.findMany({
      where: { userId: user.id },
      include: {
        product: true,
      },
      orderBy: { createdAt: "desc" },
    });
  });

// Get purchase by Stripe session ID
export const getPurchaseBySessionAction = async (sessionId: string) => {
  return await db.purchaseProduct.findMany({
    where: { stripeSessionId: sessionId },
    include: { product: true, user: true },
  });
};
