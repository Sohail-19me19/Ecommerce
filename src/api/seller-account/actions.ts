"use server";
import { withAuth } from "@/helpers";
import { SellerInput, SellerResponse } from "./dto";
import { CLOUD_NAME, UPLOAD_PRESET_PROFILE } from "@/config";
import { db } from "@/db";
import { Role, SellerProfile } from "@prisma/client";

export const addSellerProfileAction = async (data: SellerInput) =>
  withAuth<SellerInput, Promise<SellerResponse>>(data, async (args, user) => {
    const { image, ...rest } = args;

    const currentUser = await db.user.findUnique({
      where: { id: user.id },
    });

    if (currentUser?.role !== Role.USER) {
      throw new Error("Only users can become sellers.");
    }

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

    const res = await uploadRes.json();

    const imageUrl: string = res.secure_url;

    await db.sellerProfile.create({
      data: { ...rest, userId: user.id!, logo: imageUrl },
    });

    await db.user.update({
      where: { id: user.id },
      data: { role: Role.SELLER },
    });

    return { success: true, role: Role.SELLER };
  });

export const getSellerProfileAction = async () =>
  withAuth<undefined, SellerProfile | null>(undefined, async (_, user) => {
    return await db.sellerProfile.findUnique({
      where: { userId: user.id },
    });
  });
