import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createPurchaseFromCartAction } from "@/api/purchase/actions";
import { stripe } from "@/libs/stripe";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  console.log("🔔 Webhook received!");

  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    console.log("📝 Webhook signature present:", !!signature);

    if (!signature) {
      console.error("❌ No signature found");
      return NextResponse.json({ error: "No signature" }, { status: 400 });
    }

    if (!webhookSecret) {
      console.error("❌ STRIPE_WEBHOOK_SECRET not configured");
      return NextResponse.json(
        { error: "Webhook secret not configured" },
        { status: 500 },
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      console.log("✅ Webhook signature verified");
    } catch (err: any) {
      console.error("❌ Webhook signature verification failed:", err.message);
      return NextResponse.json(
        { error: `Webhook Error: ${err.message}` },
        { status: 400 },
      );
    }

    console.log("📦 Event type:", event.type);

    // Handle the checkout.session.completed event
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      console.log("🎉 Payment successful! Session ID:", session.id);
      console.log("💰 Amount:", session.amount_total, session.currency);

      // Get userId from metadata
      const userId = session.metadata?.userId;

      console.log("👤 User ID from metadata:", userId);

      if (!userId) {
        console.error("❌ No userId in session metadata");
        console.log("📋 Session metadata:", session.metadata);
        return NextResponse.json(
          { error: "No userId found in session metadata" },
          { status: 400 },
        );
      }

      try {
        console.log("🔄 Creating purchase records...");

        const result = await createPurchaseFromCartAction(userId, session.id);

        console.log("✅ Purchase created successfully!");
        console.log("📦 Purchases:", result.purchases.length, "items");
        console.log("🛒 Cart cleared");
        console.log("📈 Product sellCount updated");

        // Retrieve the full session with shipping details
        const fullSession = await stripe.checkout.sessions.retrieve(
          session.id,
          {
            expand: ["customer_details"],
          },
        );

        // Save shipping address from Stripe session
        if (fullSession.customer_details?.address) {
          try {
            const { db } = await import("@/db");
            const shippingAddress = fullSession.customer_details.address;
            const shippingName = fullSession.customer_details.name;

            await db.address.upsert({
              where: { userId },
              update: {
                fullName: shippingName || "",
                phone: fullSession.customer_details?.phone || "",
                line1: shippingAddress.line1 || "",
                line2: shippingAddress.line2 || "",
                city: shippingAddress.city || "",
                state: shippingAddress.state || "",
                postalCode: shippingAddress.postal_code || "",
                country: shippingAddress.country || "US",
              },
              create: {
                userId: userId,
                fullName: shippingName || "",
                phone: fullSession.customer_details?.phone || "",
                line1: shippingAddress.line1 || "",
                line2: shippingAddress.line2 || "",
                city: shippingAddress.city || "",
                state: shippingAddress.state || "",
                postalCode: shippingAddress.postal_code || "",
                country: shippingAddress.country || "US",
              },
            });

            console.log("📍 Shipping address saved to database");
          } catch (addressError) {
            console.error("⚠️ Failed to save shipping address:", addressError);
            // Don't fail the webhook if address save fails
          }
        }

        // Save payment method details if available
        if (fullSession.customer && fullSession.payment_intent) {
          try {
            const { db } = await import("@/db");

            // Get payment method details from Stripe
            const paymentIntent = await stripe.paymentIntents.retrieve(
              fullSession.payment_intent as string,
            );

            if (paymentIntent.payment_method) {
              const paymentMethodId = paymentIntent.payment_method as string;
              const paymentMethod =
                await stripe.paymentMethods.retrieve(paymentMethodId);

              if (paymentMethod.customer !== fullSession.customer) {
                await stripe.paymentMethods.attach(paymentMethodId, {
                  customer: fullSession.customer as string,
                });
                await stripe.customers.update(fullSession.customer as string, {
                  invoice_settings: {
                    default_payment_method: paymentMethodId,
                  },
                });
                console.log("💳 Payment method attached to customer");
              }

              if (paymentMethod.card) {
                await db.paymentMethod.upsert({
                  where: { userId },
                  update: {
                    cardLast4: paymentMethod.card.last4,
                    cardBrand: paymentMethod.card.brand,
                    stripeCustomerId: fullSession.customer as string,
                  },
                  create: {
                    userId,
                    cardLast4: paymentMethod.card.last4,
                    cardBrand: paymentMethod.card.brand,
                    stripeCustomerId: fullSession.customer as string,
                  },
                });

                console.log("💳 Payment method saved");
              }
            }
          } catch (pmError) {
            console.error("⚠️ Failed to save payment method:", pmError);
            // Don't fail the webhook if payment method save fails
          }
        }
      } catch (error: any) {
        console.error("❌ Failed to process purchase:", error);
        console.error("Error details:", error.message);
        console.error("Stack trace:", error.stack);

        // Return error so Stripe will retry
        return NextResponse.json(
          { error: "Failed to process purchase" },
          { status: 500 },
        );
      }
    } else if (event.type === "checkout.session.async_payment_succeeded") {
      console.log("⏱️ Async payment succeeded");
      const session = event.data.object as Stripe.Checkout.Session;

      const userId = session.metadata?.userId;
      if (userId) {
        try {
          await createPurchaseFromCartAction(userId, session.id);
          console.log("✅ Async payment processed");
        } catch (error) {
          console.error("❌ Failed to process async payment:", error);
          return NextResponse.json(
            { error: "Failed to process async payment" },
            { status: 500 },
          );
        }
      }
    } else {
      console.log("ℹ️ Unhandled event type:", event.type);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("❌ Webhook handler error:", error);
    console.error("Error message:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
