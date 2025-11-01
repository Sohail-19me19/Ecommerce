import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/libs";
import { stripe } from "@/libs/stripe";
import { db } from "@/db";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { items } = await req.json();

    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.title,
          images: [item.product.productImage],
          description: `Size: ${item.size}, Color: ${item.color}`,
        },
        unit_amount: Math.round(Number(item.product.price) * 100),
      },
      quantity: item.quantity,
    }));

    // Get user's saved address from database
    const savedAddress = await db.address.findUnique({
      where: { userId: session.user.id },
    });

    // Get or create Stripe customer
    let customerId: string | undefined;

    const paymentMethod = await db.paymentMethod.findUnique({
      where: { userId: session.user.id },
    });

    if (paymentMethod?.stripeCustomerId) {
      customerId = paymentMethod.stripeCustomerId;

      // Update customer with address if we have one
      if (savedAddress) {
        await stripe.customers.update(customerId, {
          shipping: {
            name: savedAddress.fullName,
            phone: savedAddress.phone,
            address: {
              line1: savedAddress.line1,
              line2: savedAddress.line2 || undefined,
              city: savedAddress.city,
              state: savedAddress.state,
              postal_code: savedAddress.postalCode,
              country: savedAddress.country,
            },
          },
        });
      }
    } else if (savedAddress) {
      // Create new customer with address
      const customer = await stripe.customers.create({
        email: session.user.email || undefined,
        metadata: {
          userId: session.user.id.toString(),
        },
        shipping: {
          name: savedAddress.fullName,
          phone: savedAddress.phone,
          address: {
            line1: savedAddress.line1,
            line2: savedAddress.line2 || undefined,
            city: savedAddress.city,
            state: savedAddress.state,
            postal_code: savedAddress.postalCode,
            country: savedAddress.country,
          },
        },
      });
      customerId = customer.id;
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${req.headers.get("origin")}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get("origin")}/cart`,
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "PK", "AU"],
      },
      metadata: {
        userId: session.user.id.toString(),
      },
      // Only use customer OR customer_email, not both
      ...(customerId
        ? { customer: customerId }
        : { customer_email: session.user.email || undefined }),
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error: any) {
    console.error("Stripe error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
