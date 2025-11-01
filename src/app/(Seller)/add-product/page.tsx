"use client";
import { ProductInput, ProductSchema, useAddProduct } from "@/api/products";
import { zodResolver } from "@hookform/resolvers/zod";
import { App, Button, Card, Checkbox, Spin, Typography } from "antd";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

const categories = [
  { label: "Clothes 👕", value: "cloth" },
  { label: "Shoes 👟", value: "shoes" },
  { label: "Watch ⌚", value: "watch" },
  { label: "Mobile 📱", value: "mobile" },
];
const sizeOptions = [
  { label: "XXS", value: "XXS" },
  { label: "XS", value: "XS" },
  { label: "S", value: "S" },
  { label: "M", value: "M" },
  { label: "L", value: "L" },
  { label: "XL", value: "XL" },
  { label: "XXL", value: "XXL" },
  { label: "3XL", value: "3XL" },
  { label: "4XL", value: "4XL" },
];

const colorOptions = [
  { label: "Red 🔴", value: "Red" },
  { label: "Blue 🔵", value: "Blue" },
  { label: "Black ⚫", value: "Black" },
  { label: "White ⚪", value: "White" },
  { label: "Green 🟢", value: "Green" },
  { label: "Yellow 🟡", value: "Yellow" },
];

const AddProduct = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { mutateAsync: addProduct, isPending } = useAddProduct();
  const { message } = App.useApp();

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    control,
  } = useForm<ProductInput>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      title: "",
      description: "",
      image: null,
      price: "",
      category: "",
      color: [],
      size: [],
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await addProduct(values);
      reset();
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      message.success("Product added successfully!");
    } catch (err: any) {
      message.error(err.message || "Something went wrong");
    }
  });

  return (
    <Card className="mx-auto flex max-w-xl items-center justify-center border-none bg-[#fcfcfc] px-4 py-4 shadow sm:px-6 md:px-8">
      <form onSubmit={onSubmit} className="flex w-full flex-col">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="mx-auto flex h-40 w-full max-w-xs cursor-pointer items-center justify-center overflow-hidden rounded-lg transition-all hover:border-black sm:h-48 sm:w-52"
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
          type="text" 
          placeholder="Title" 
          {...register("title")}
          className="mt-2 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 sm:text-base"
        />
        <input
          type="text"
          placeholder="Description"
          {...register("description")}
          className="mt-2 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 sm:text-base"
        />

        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <select
              {...field}
              className="rounded border p-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          )}
        />
        <Typography.Text type="danger">
          {errors.category?.message?.toString()}
        </Typography.Text>

        <input
          type="text"
          placeholder="Price format 00.00"
          {...register("price")}
          className="mt-2 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 sm:text-base"
        />
        <Typography.Text type="danger">{errors.price?.message}</Typography.Text>

        <Controller
          control={control}
          name="size"
          render={({ field }) => (
            <Checkbox.Group
              {...field}
              options={sizeOptions}
              className="flex gap-3"
              onChange={(val) => field.onChange(val)}
            />
          )}
        />
        <Typography.Text type="danger">{errors.size?.message}</Typography.Text>

        <Controller
          control={control}
          name="color"
          render={({ field }) => (
            <Checkbox.Group
              {...field}
              options={colorOptions}
              className="flex gap-3"
              onChange={(val) => field.onChange(val)}
            />
          )}
        />
        <Typography.Text type="danger">{errors.color?.message}</Typography.Text>
        <Button
          type="primary"
          htmlType="submit"
          shape="round"
          size="large"
          disabled={isPending}
          className={`mt-4 w-full sm:mt-6 ${isPending ? "border-none bg-white shadow-none" : ""}`}
        >
          {isPending ? (
            <Spin size="default" className="rounded-full" />
          ) : (
            "Add Product"
          )}
        </Button>
      </form>
    </Card>
  );
};

export default AddProduct;
