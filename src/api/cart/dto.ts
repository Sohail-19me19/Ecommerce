import z from "zod";
import { Cart, Product, User } from "@prisma/client";

export const AddCartSchema = z.object({
  productId: z.number().min(1, "Product ID required"),
  quantity: z.number().min(1, "Minimum quantity is 1").default(1),
  color: z.string().min(1, "Please select a color."),
  size: z.string().min(1, "Please choose a size."),
});

export type AddCartInput = z.infer<typeof AddCartSchema>;

export const UpdateCartSchema = z.object({
  id: z.number(),
  quantity: z.number().min(1, "Minimum quantity is 1"),
});

export type UpdateCartInput = z.infer<typeof UpdateCartSchema>;

export type RemoveCartInput = number;

export interface CartWithProduct extends Cart {
  product: Product;
  user: User;
}
