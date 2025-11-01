/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { getDiscount, makeProductSlug } from "@/helpers";
import { Product } from "@prisma/client";
import { Button, Rate, Slider } from "antd";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { LuSlidersVertical } from "react-icons/lu";

const categories = [
  { slug: "all", label: "📦 All" },
  { slug: "cloth", label: "👕 Clothes" },
  { slug: "shoes", label: "👟 Shoes" },
  { slug: "watch", label: "⌚ Watches" },
  { slug: "mobile", label: "📱 Mobiles" },
];

const colors = [
  "Green",
  "Red",
  "Yellow",
  "Orange",
  "Skyblue",
  "Blue",
  "Purple",
  "Pink",
  "White",
  "Black",
];

const sizes = [
  { label: "XXS", value: "XXS" },
  { label: "XS", value: "XS" },
  { label: "Small", value: "S" },
  { label: "Medium", value: "M" },
  { label: "Large", value: "L" },
  { label: "XL", value: "XL" },
  { label: "XXL", value: "XXL" },
  { label: "3XL", value: "3XL" },
  { label: "4XL", value: "4XL" },
];

const DisplayProducts = ({
  slug,
  products,
}: {
  slug: string;
  products: Product[];
}) => {
  const [price, setPrice] = useState([50, 200]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [filterProducts, setFilterProducts] = useState<Product[]>([]);

  useEffect(() => {
    applyFilters();
  }, []);

  const applyFilters = () => {
    const filteredProducts = products.filter((p) => {
      const isPriceMatch =
        Number(p.price) >= price[0] && Number(p.price) <= price[1];
      const isColorMatch =
        selectedColors.length === 0 ||
        selectedColors.some((selectedColors) =>
          p.color.includes(selectedColors),
        );
      const isSizeMatch =
        selectedSizes.length === 0 ||
        selectedSizes.some((selectedSizes) => p.size.includes(selectedSizes));
      return isPriceMatch && isColorMatch && isSizeMatch;
    });
    setFilterProducts(filteredProducts);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };
  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color],
    );
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">
      <aside className="w-full shrink-0 space-y-4 rounded-2xl border border-[#f0f0f0] p-4 lg:w-64 lg:space-y-6 lg:p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold sm:text-lg">Filters</h3>
          <LuSlidersVertical
            style={{ strokeWidth: 3, fontSize: "1.1rem", color: "#b0b0b0" }}
            className="sm:text-xl"
          />
        </div>

        <div className="border border-[#f0f0f0]" />

        <div className="flex flex-col space-y-1">
          {categories.map((item) => (
            <Link
              key={item.slug}
              href={`/category/${item.slug}`}
              className={`block rounded-md px-2 py-2 text-sm font-medium transition-colors sm:text-base ${
                slug === item.slug
                  ? "bg-gray-100 font-semibold text-black"
                  : "text-gray-600 hover:bg-gray-50"
              } `}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="border border-[#f0f0f0]" />

        <div>
          <h4 className="mb-2 text-base font-bold sm:text-lg">Price</h4>
          <Slider
            range
            min={0}
            max={300}
            defaultValue={price}
            onChange={(v) => setPrice(v as number[])}
          />
          <div className="flex justify-between text-xs text-gray-600 sm:text-sm">
            <span>${price[0]}</span>
            <span>${price[1]}</span>
          </div>
        </div>

        <div className="border border-[#f0f0f0]" />

        <div>
          <h4 className="mb-2 text-base font-bold sm:text-lg">Colors</h4>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => {
              const isChecked = selectedColors.includes(color);
              return (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`relative h-7 w-7 cursor-pointer rounded-full border border-[#e0e0e0] transition-all sm:h-8 sm:w-8 ${
                    isChecked ? "scale-110 ring-2 ring-[#606060]" : "hover:scale-110"
                  } `}
                  style={{ backgroundColor: color }}
                  title={color}
                >
                  {isChecked && (
                    <div
                      className={`flex h-full w-full items-center justify-center text-sm sm:text-base ${color.toLowerCase() === "white" ? "text-black" : "text-white"} `}
                    >
                      ✓
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border border-[#f0f0f0]" />

        <div>
          <h4 className="mb-2 text-base font-bold sm:text-lg">Size</h4>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size.value}
                onClick={() => toggleSize(size.value)}
                className={`rounded-full border px-3 py-1.5 text-xs transition sm:px-4 sm:py-2 sm:text-sm ${
                  selectedSizes.includes(size.value)
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-black hover:bg-gray-100"
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[#f0f0f0]" />

        <Button
          block
          type="primary"
          className="rounded-full py-3 shadow-none sm:py-4 md:py-5"
          onClick={applyFilters}
        >
          Apply Filter
        </Button>
      </aside>
      <div className="flex-1">
        <div className="mb-4 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold capitalize sm:text-3xl">{slug}</h2>
          <p className="flex flex-wrap gap-2 text-xs text-gray-600 sm:text-sm">
            <span>Showing 1-10 of 100 Products</span>
            <span className="hidden sm:inline">|</span>
            <span>Sort by <span className="font-semibold">Most Popular</span></span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filterProducts?.map((product) => {
            const discount = getDiscount(product);
            return (
              <Link
                href={`/product-detail/${makeProductSlug(product.title, product.id)}`}
                className="group text-inherit no-underline transition-transform hover:scale-105"
                key={product.id}
              >
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-[#f0f0f0] sm:h-56 md:h-60">
                  <Image
                    src={product.productImage}
                    alt={product.title}
                    fill
                    className="rounded-xl object-cover transition-transform group-hover:scale-110"
                  />
                </div>

                <h3 className="mt-3 line-clamp-2 text-base font-bold sm:text-lg">{product.title}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <Rate
                    allowHalf
                    disabled
                    defaultValue={Number(product.rating)}
                    className="text-sm sm:text-base"
                  />
                  <span className="text-xs text-gray-500 sm:text-sm">
                    {Number(product.rating).toFixed(1)}/5
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-base font-bold sm:text-lg">${product.price}</span>
                  {product.oldPrice && (
                    <span className="text-xs text-gray-400 line-through sm:text-sm">
                      ${product.oldPrice}
                    </span>
                  )}
                  {discount && (
                    <span className="text-xs font-semibold text-red-500 sm:text-sm">
                      -{discount}%
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-3">
          <Button size="small" className="sm:size-default">Previous</Button>
          {[1, 2, 3, 4, 5].map((n) => (
            <Button key={n} size="small" type={n === 1 ? "primary" : "default"} className="sm:size-default">
              {n}
            </Button>
          ))}
          <Button size="small" className="sm:size-default">Next</Button>
        </div>
      </div>
    </div>
  );
};

export default DisplayProducts;
