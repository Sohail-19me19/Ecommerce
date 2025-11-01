import { Rate } from "antd";
import Image from "next/image";
import React from "react";
const data = [
  {
    id: 1,
    name: "Polo with Contrast Trims",
    price: 212,
    oldPrice: 242,
    rating: 4.5,
    img: "/images/SHIRT1.png",
  },
  {
    id: 2,
    name: "Gradient Graphic T-Shirt",
    price: 145,
    oldPrice: null,
    rating: 3.5,
    img: "/images/SHIRT2.png",
  },
  {
    id: 3,
    name: "Polo with Tipping Details",
    price: 180,
    oldPrice: null,
    rating: 4.5,
    img: "/images/SHIRT3.png",
  },
  {
    id: 4,
    name: "Black Striped T-Shirt",
    price: 120,
    oldPrice: 150,
    rating: 3.5,
    img: "/images/SHIRT4.png",
  },
];
const getDiscount = (product: { price: number; oldPrice: number | null }) => {
  if (!product.oldPrice) return null;
  return Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );
};
const Likes = () => {
  return (
    <div className="mt-15 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <h1 className="mb-7 scale-y-90 transform text-center text-5xl font-extrabold tracking-tighter sm:col-span-2 lg:col-span-4">
        YOU MIGHT ALSO LIKE
      </h1>
      {data.map((p) => {
        const discount = getDiscount(p);
        return (
          <div key={p.id}>
            <div className="flex h-60 w-60 items-center justify-center rounded-xl bg-[#f0f0f0]">
              <Image src={p.img} alt={p.name} width={200} height={200} />
            </div>

            <h3 className="mt-2 text-lg font-bold">{p.name}</h3>
            <div className="mt-2 flex items-center">
              <Rate allowHalf disabled defaultValue={p.rating} />
              <span className="ml-2 text-sm text-gray-500">
                {p.rating.toFixed(1)}/5
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <span className="text-2xl font-semibold">${p.price}</span>
              {p.oldPrice && (
                <span className="text-2xl font-semibold text-gray-400 line-through">
                  ${p.oldPrice}
                </span>
              )}
              {discount && (
                <span className="text-lg font-semibold text-red-500">
                  -{discount}%
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Likes;
