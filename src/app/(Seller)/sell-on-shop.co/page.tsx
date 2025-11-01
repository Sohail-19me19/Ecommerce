"use client";
import {
  SellerInput,
  SellerSchema,
  useAddSellerProfile,
} from "@/api/seller-account";
import { zodResolver } from "@hookform/resolvers/zod";
import { App, Button, Card, Spin, Typography } from "antd";
import { useSession } from "next-auth/react";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";

const SellOnShopCo = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { mutateAsync: sellerProfile, isPending } = useAddSellerProfile();
  const { message } = App.useApp();
  const { data: session, update } = useSession();

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<SellerInput>({
    resolver: zodResolver(SellerSchema),
    defaultValues: {
      storeName: "",
      description: "",
      image: null,
      phone: "",
      address: "",
      city: "",
      country: "",
      bankAccount: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const updatedProfile = await sellerProfile(values);
      console.log(updatedProfile.role);
      await update({
        user: {
          ...session?.user,
          role: updatedProfile.role,
        },
      });
      console.log(session?.user.role);
      reset();
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      message.success("🎉Congratulations! your are become seller now");
    } catch (err: any) {
      if (
        (err?.message ?? "")
          .toString()
          .toLowerCase()
          .includes("Only users can become sellers")
      ) {
        message.error("Admins cannot become sellers.");
      } else {
        message.error("Something went wrong, please try again.");
      }
    }
  });

  return (
    <Card className="mx-auto flex max-w-xl items-center justify-center border-none bg-[#fcfcfc] py-4 shadow">
      <h1 className="mb-4 text-2xl font-bold">Become a Seller</h1>
      <form onSubmit={onSubmit} className="flex flex-col">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="mx-auto flex h-52 w-52 cursor-pointer items-center justify-center overflow-hidden rounded-lg hover:border-black"
          style={{ border: preview ? "2px solid #ccc" : "2px dashed #a0a0a0" }}
        >
          {preview ? (
            <Image
              src={preview}
              alt="Preview"
              width={192}
              height={192}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          ) : (
            <Typography.Text className="flex h-full w-full items-center justify-center text-[#a0a0a0] hover:font-semibold hover:text-black">
              Click to choose image
            </Typography.Text>
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          {...register("image")}
          ref={(e) => {
            register("image").ref(e);
            fileInputRef.current = e;
          }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setPreview(URL.createObjectURL(file));
              reset({ image: file });
            }
          }}
          style={{ display: "none" }}
        />

        <Typography.Text type="danger" className="h-8">
          {errors.image?.message?.toString()}
        </Typography.Text>
        <input
          {...register("storeName")}
          placeholder="Store Name"
          className="rounded border p-2"
        />
        <Typography.Text type="danger" className="h-8">
          {errors.storeName?.message}
        </Typography.Text>
        <input
          {...register("phone")}
          placeholder="Phone Number"
          className="rounded border p-2"
        />
        <Typography.Text type="danger" className="h-8">
          {errors.phone?.message}
        </Typography.Text>
        <input
          {...register("address")}
          placeholder="Address"
          className="rounded border p-2"
        />
        <Typography.Text type="danger" className="h-8">
          {errors.address?.message}
        </Typography.Text>
        <input
          {...register("city")}
          placeholder="City"
          className="rounded border p-2"
        />
        <Typography.Text type="danger" className="h-8">
          {errors.city?.message}
        </Typography.Text>
        <input
          {...register("country")}
          placeholder="Country"
          className="rounded border p-2"
        />
        <Typography.Text type="danger" className="h-8">
          {errors.country?.message}
        </Typography.Text>
        <input
          {...register("bankAccount")}
          placeholder="Bank Account (optional)"
          className="rounded border p-2"
        />
        <textarea
          {...register("description")}
          placeholder="Store Description"
          className="mb-5 rounded border p-2"
        />
        <Button
          type="primary"
          htmlType="submit"
          shape="round"
          size="large"
          disabled={isPending}
          className={`${isPending ? "border-none bg-white shadow-none" : ""}`}
        >
          {isPending ? (
            <Spin size="default" className="rounded-full" />
          ) : (
            "Submit"
          )}
        </Button>
      </form>
    </Card>
  );
};

export default SellOnShopCo;
