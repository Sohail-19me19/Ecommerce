import { Product, PurchaseProduct } from "@prisma/client";

export type PurchaseWithProduct = PurchaseProduct & {
  product: Product;
};
