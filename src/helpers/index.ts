import { auth } from "@/libs";
import { User } from "@prisma/client";

export async function withAuth<TArgs, TResult>(
  args: TArgs,
  fn: (args: TArgs, user: User) => TResult | Promise<TResult>,
): Promise<TResult> {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return fn(args, session.user as User);
}

export const makeProductSlug = (title: string, id: number): string => {
  const slugTitle = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `${slugTitle}-${id}`;
};

export const parseProductSlug = (slug: string): number | null => {
  const parts = slug.split("-");
  const id = parts.pop();
  return id && !isNaN(Number(id)) ? Number(id) : null;
};

export const getDiscount = (product: {
  price: string;
  oldPrice: string | null;
}) => {
  if (!product.oldPrice) return null;
  return Math.round(
    ((Number(product.oldPrice) - Number(product.price)) /
      Number(product.oldPrice)) *
      100,
  );
};
