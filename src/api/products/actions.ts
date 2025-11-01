"use server";
import { withAuth } from "@/helpers";
import {
  EditStatusInput,
  GetProductsInput,
  ProductInput,
  updatePriceInput,
} from "./dto";

import { db } from "@/db";
import { CLOUD_NAME, UPLOAD_PRESET_PROFILE } from "@/config";
import { Product, ProductStatus, Role, User } from "@prisma/client";
import { auth } from "@/libs";

export const AddProductAction = async (data: ProductInput) =>
  withAuth<ProductInput, Promise<{ success: true }>>(
    data,
    async (args, user) => {
      const { image, ...rest } = args;

      if (!image) throw new Error("No file provided");

      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", UPLOAD_PRESET_PROFILE as string);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (!uploadRes.ok) throw new Error("Image upload failed");

      const res = await uploadRes.json();

      const imageUrl: string = res.secure_url;

      await db.product.create({
        data: {
          ...rest,
          userId: user.id,
          productImage: imageUrl,
        },
      });

      return { success: true };
    },
  );

export const getProductsAction = async (data: GetProductsInput) => {
  const session = await auth();
  const { status, sortBy = "new" } = data;

  if (status === ProductStatus.APPROVED) {
    const orderField = sortBy === "top" ? "sellcount" : "createdAt";

    return await db.product.findMany({
      where: { status: ProductStatus.APPROVED },
      orderBy: { [orderField]: "desc" },
    });
  }

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const user = session.user as User;
  const userOnly = !status;

  if (userOnly && user.role !== Role.SELLER && user.role !== Role.ADMIN) {
    throw new Error("Only sellers can view their products.");
  }

  if (!userOnly && !status && user.role !== Role.ADMIN) {
    throw new Error("Only admins can view all products.");
  }

  const orderField = sortBy === "top" ? "sellcount" : "createdAt";

  return await db.product.findMany({
    where: {
      ...(status && { status }),
      ...(userOnly && user.role === Role.SELLER && { userId: user.id }),
    },
    orderBy: { [orderField]: "desc" },
  });
};

export const editStatusAction = async (data: EditStatusInput) =>
  withAuth<EditStatusInput, Product>(data, async (args) => {
    return await db.product.update({
      where: { id: args.id },
      data: { status: args.status },
    });
  });

export const deleteProductAction = async (id: number) =>
  withAuth<number, Product>(id, async (productId) => {
    return await db.product.delete({
      where: { id: productId },
    });
  });

export const updateProductPriceAction = async (data: updatePriceInput) =>
  withAuth<updatePriceInput, Promise<Product>>(data, async (args, user) => {
    const product = await db.product.findUnique({
      where: { id: args.id },
    });

    if (!product) throw new Error("Product not found");

    if (product.userId !== user.id && user.role !== Role.SELLER) {
      throw new Error("Unauthorized to update this product’s price");
    }

    return await db.product.update({
      where: { id: args.id },
      data: {
        oldPrice: product.price,
        price: args.newPrice,
      },
    });
  });
