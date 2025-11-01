"use client";
import { useGetUserPurchases } from "@/api/purchase";
import { useGetReviewByProductAndUser } from "@/api/reviews";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

function ReviewLink({
  productId,
  userId,
}: {
  productId: number;
  userId: string;
}) {
  const { data: review, isLoading } = useGetReviewByProductAndUser(
    productId,
    userId,
  );

  if (isLoading) {
    return <span className="text-gray-400">Loading...</span>;
  }

  if (review) {
    return <span className="text-green-600">✓ Reviewed</span>;
  }

  return (
    <Link
      href={`/review?productId=${productId}`}
      className="text-blue-600 hover:underline"
    >
      Write Review
    </Link>
  );
}

export default function OrdersPage() {
  const { data: purchases, isLoading } = useGetUserPurchases();
  const { data: session } = useSession();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading orders...
      </div>
    );
  }

  if (!purchases || purchases.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="mb-4 text-2xl font-bold">No Orders Yet</h1>
        <p className="mb-6 text-gray-600">
          Start shopping to see your orders here.
        </p>
        <Link
          href="/"
          className="rounded-full bg-black px-8 py-3 text-white transition hover:bg-gray-800"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-white px-4 py-6 sm:px-8 sm:py-8 md:px-12 lg:px-20 lg:py-10">
      <div className="mb-6">
        <Link href="/" className="text-sm text-gray-600 transition-colors hover:text-black sm:text-base">
          ← Back to Home
        </Link>
      </div>

      <h1 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl md:text-4xl">My Orders</h1>

      <div className="space-y-4 sm:space-y-6">
        {purchases.map((purchase) => (
          <div key={purchase.id} className="rounded-2xl border p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
              <div className="relative h-32 w-full flex-shrink-0 rounded-lg bg-gray-100 sm:h-32 sm:w-32">
                <Image
                  src={purchase.product.productImage}
                  alt={purchase.product.title}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-lg font-semibold sm:text-xl line-clamp-2">
                    {purchase.product.title}
                  </h2>
                  {session?.user?.id && (
                    <ReviewLink
                      productId={purchase.productId}
                      userId={session.user.id}
                    />
                  )}
                </div>

                <div className="mb-3 flex flex-wrap gap-3 text-sm text-gray-600 sm:gap-4 sm:text-base">
                  <p>
                    Size: <span className="font-medium">{purchase.size}</span>
                  </p>
                  <p>
                    Color: <span className="font-medium">{purchase.color}</span>
                  </p>
                  <p>
                    Quantity:{" "}
                    <span className="font-medium">{purchase.quantity}</span>
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Ordered on{" "}
                      {new Date(purchase.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-xl font-bold sm:text-2xl">
                    ${(Number(purchase.price) * purchase.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
