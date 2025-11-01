"use server";

import { parseProductSlug } from "@/helpers";
import { db } from "@/db";
import ProductDetail from "./product-detail";

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const productId = parseProductSlug(slug);
  if (!productId)
    return (
      <div className="h-screen p-10 text-center">
        <h1 className="text-2xl font-bold">
          We&apos;re Sorry, an error has occurred
        </h1>
        <p className="text-gray-500">We seems to have lost this page</p>
      </div>
    );

  const product = await db.product.findUnique({
    where: { id: Number(productId) },
    include: { user: true },
  });

  if (!product) {
    return (
      <div className="h-screen p-10 text-center">
        <h1 className="text-2xl font-bold">🚫 Product not found!</h1>
        <p className="text-gray-500">It may have been removed or deleted.</p>
      </div>
    );
  }

  return <ProductDetail product={product} />;
};

export default Page;
