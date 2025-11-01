import { Product, ProductStatus, User } from "@prisma/client";
import z from "zod";

export const ProductSchema = z.object({
  image: z
    .any()
    .transform((input) => {
      if (input instanceof File) return input as File;
      if (typeof (input as any)?.item === "function") {
        return ((input as FileList)?.item(0) as File) ?? null;
      }
      if (Array.isArray(input) && input.length > 0)
        return (input[0] as File) ?? null;
      return null;
    })
    .refine((file) => file instanceof File, {
      message: "Image file is required",
    }),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is reuired"),
  category: z
    .enum(["", "cloth", "shoes", "watch", "mobile"])
    .refine((val) => val !== "", { message: "Please select the category" }),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid price"),
  color: z.array(z.string()).nonempty(),
  size: z.array(z.string()).nonempty(),
});

export type ProductInput = z.infer<typeof ProductSchema>;

export type EditStatusInput = {
  id: number;
  status: ProductStatus;
};

export type GetProductsInput = {
  status?: ProductStatus;
  sortBy?: "new" | "top";
};

export interface ProductWithSeller extends Product {
  user: User;
}

export type updatePriceInput = {
  id: number;
  newPrice: string;
};
