"use client";
import { App, Rate, Tabs, TabsProps } from "antd";
import React, { useState } from "react";
import Reviews from "../reviews";
import Likes from "../likes";
import { ProductWithSeller } from "@/api/products";
import { AddCartSchema, useAddToCart } from "@/api/cart";
import z from "zod";
import Link from "next/link";
import { getDiscount } from "@/helpers";

const ProductDetail = ({ product }: { product: ProductWithSeller }) => {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [count, setCount] = useState(0);
  const { mutateAsync: addToCart, isPending } = useAddToCart();
  const { message } = App.useApp();

  const increment = () => setCount(count + 1);
  const decreament = () => setCount(count > 0 ? count - 1 : 0);

  const handleAddToCart = async () => {
    try {
      const validatedData = AddCartSchema.parse({
        productId: product.id,
        quantity: count,
        color: selectedColor,
        size: selectedSize,
      });

      await addToCart(validatedData, {
        onSuccess: () => message.success("Added to cart!"),
        onError: (err) => message.error(err.message),
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        message.error(error.issues[0].message);
      } else {
        message.error("Something went wrong");
      }
    }
  };

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "Rating & Reviews",
      children: <Reviews productId={product.id} />,
    },
    {
      key: "2",
      label: "FAQs",
      children: <div>Content of Tab 3</div>,
    },
  ];

  return (
    <section className="mb-8 flex flex-col bg-white px-4 sm:mb-12 md:mb-30 md:px-8 lg:px-20">
      <span className="flex items-center gap-2 border-t border-[#e0e0e0] py-4 text-sm text-[#808080] capitalize sm:text-base">
        <Link href="/category/all" className="text-inherit hover:text-[#111111]">
          Category
        </Link>
        <span className="scale-y-160 transform">&gt;</span>
        {product.category}
      </span>
      <div className="mb-8 flex flex-col gap-6 md:mb-12 lg:mb-20 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex justify-center lg:justify-start">
          <div
            className="h-[300px] w-full rounded-xl bg-[#f3f3f3] bg-cover bg-center bg-no-repeat sm:h-[400px] md:w-[400px] lg:h-[400px] lg:w-[360px]"
            style={{ backgroundImage: `url(${product.productImage})` }}
          />
        </div>

        <div className="flex-1 lg:max-w-xl">
          <h1 className="scale-y-90 transform text-2xl font-extrabold tracking-tighter sm:text-3xl md:text-4xl">
            {product.title.toUpperCase()}
          </h1>
          <div className="my-2 flex items-center gap-3">
            <Rate value={Number(product.rating)} allowHalf disabled className="text-sm sm:text-base" />
            <span className="text-sm sm:text-base">{product.rating}/5</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xl font-bold sm:text-2xl">${product.price}</span>
            {product.oldPrice && (
              <>
                <span className="text-xl font-bold text-[#808080] line-through sm:text-2xl">
                  ${Number(product.oldPrice)}
                </span>
                <span className="rounded-full bg-red-100 px-2 py-1 text-sm text-red-400 sm:text-base md:text-lg">
                  -{getDiscount(product)}%
                </span>
              </>
            )}
          </div>
          <p className="mt-2 text-sm text-[#808080] sm:text-base">{product.description}</p>

          <div className="my-4 border border-[#f0f0f0]" />

          <div>
            <h1 className="mb-3 text-base text-[#808080] sm:text-lg">Select Colors</h1>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {product.color.map((color, i) => (
                <label key={i} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="color"
                    value={color}
                    checked={selectedColor === color}
                    onChange={() => setSelectedColor(color)}
                    className="peer hidden"
                  />
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white transition-all sm:h-12 sm:w-12 ${selectedColor === color ? "ring-2 ring-[#606060] ring-offset-2" : ""}`}
                    style={{ backgroundColor: color }}
                  >
                    {selectedColor === color && (
                      <span className={`text-lg font-bold ${color.toLowerCase() === "white" ? "text-black" : "text-white"}`}>✓</span>
                    )}
                  </div>
                </label>
              ))}
            </div>

            <div className="my-4 border border-[#f0f0f0]" />

            <div>
              <h1 className="mb-3 text-base text-[#808080] sm:text-lg">Choose Size</h1>
              <div className="mt-2 flex flex-wrap gap-3 sm:gap-4">
                {product.size.map((size, i) => (
                  <label key={i} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="size"
                      value={size}
                      checked={selectedSize === size}
                      onChange={() => setSelectedSize(size)}
                      className="peer hidden"
                    />
                    <div
                      className={`rounded-full px-4 py-2 text-sm transition-all sm:px-5 sm:text-base ${
                        selectedSize === size
                          ? "bg-[#111111] text-white"
                          : "bg-[#f0f0f0] text-[#808080] hover:bg-gray-200"
                      }`}
                    >
                      {size}
                    </div>
                  </label>
                ))}
              </div>

              <div className="my-4 border border-[#f0f0f0]" />

              <div className="my-4 flex flex-col gap-4 sm:flex-row">
                <div className="flex flex-1 items-center justify-center gap-8 rounded-full bg-[#f0f0f0] py-3 text-lg sm:gap-10 sm:py-2 sm:text-xl md:text-2xl">
                  <button
                    onClick={decreament}
                    className="cursor-pointer font-bold transition-transform hover:scale-125"
                  >
                    -
                  </button>
                  <span className="min-w-[2rem] text-center">{count}</span>
                  <button
                    onClick={increment}
                    className="cursor-pointer font-bold transition-transform hover:scale-125"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={isPending || count === 0}
                  className="flex-1 rounded-full bg-[#111111] py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:py-4 sm:text-base"
                >
                  {isPending ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Tabs defaultActiveKey="1" items={items} className="my-tabs" />
      </div>
      <Likes />
    </section>
  );
};

export default ProductDetail;
