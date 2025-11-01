"use server";
import { db } from "@/db";

export async function updateProductAverageRating(productId: number) {
  const reviews = await db.review.findMany({
    where: { productId },
    select: { rating: true },
  });

  if (reviews.length === 0) {
    await db.product.update({
      where: { id: productId },
      data: { rating: "0" },
    });
    return;
  }

  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const decimalPart = avg % 1;
  let rounded: number;

  if (decimalPart < 0.25) rounded = Math.floor(avg);
  else if (decimalPart < 0.75) rounded = Math.floor(avg) + 0.5;
  else rounded = Math.ceil(avg);

  await db.product.update({
    where: { id: productId },
    data: { rating: rounded.toString() },
  });

  return rounded;
}
