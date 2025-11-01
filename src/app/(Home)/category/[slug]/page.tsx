"use server";
import React from "react";

import { ProductStatus } from "@prisma/client";
import { db } from "@/db";
import DisplayProducts from "../display-products";
import Link from "next/link";

const CategoryPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const categoryFilter = slug !== "all" ? { category: slug } : {};
  const products = await db.product.findMany({
    where: {
      status: ProductStatus.APPROVED,
      ...categoryFilter,
    },
  });

  return (
    <section className="mb-8 flex flex-col bg-white px-4 sm:mb-12 md:mb-30 md:px-8 lg:px-20">
      <span className="flex items-center gap-2 border-t border-[#e0e0e0] py-4 text-sm text-[#808080] capitalize sm:text-base">
        <Link href="/" className="text-inherit hover:text-[#111111]">
          Home
        </Link>
        <span className="scale-y-160 transform">&gt;</span>
        {slug}
      </span>
      <div className="flex justify-between gap-4">
        <DisplayProducts slug={slug} products={products} />
      </div>
    </section>
  );
};

export default CategoryPage;
