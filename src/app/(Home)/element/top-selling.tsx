"use client";
import { useGetProducts } from "@/api/products";
import { makeProductSlug } from "@/helpers";
import { ProductStatus } from "@prisma/client";
import { Rate, Skeleton } from "antd";
import Image from "next/image";
import Link from "next/link";
import React from "react";

// const topSellingProducts = [
//   {
//     id: 1,
//     name: "Flexible Black T-Shirt",
//     price: 180,
//     rating: 4.5,
//     img: "/images/T-Shirt5.png",
//     imgW: 200,
//     imgH: 200,
//   },
//   {
//     id: 2,
//     name: "New Designed T-Shirts",
//     price: 110,
//     rating: 4,
//     img: "/images/T-Shirt6.png",
//     imgW: 200,
//     imgH: 200,
//   },
//   {
//     id: 3,
//     name: "Skiny Fit Jeans",
//     price: 200,
//     rating: 5,
//     img: "/images/Jeans1.png",
//     imgW: 200,
//     imgH: 200,
//   },
//   {
//     id: 4,
//     name: "Casual Flexible Jeans",
//     price: 120,
//     rating: 3.5,
//     img: "/images/Jeans2.png",
//     imgW: 200,
//     imgH: 200,
//   },
// ];

const TopSelling = () => {
  const { data: products, isPending } = useGetProducts({
    status: ProductStatus.APPROVED,
    sortBy: "top",
  });

  const skeletons = Array(4).fill(null);

  return (
    <section className="mt-8 px-4 sm:mt-12 sm:px-6 md:mt-15 md:px-12 lg:px-20">
      <div className="flex flex-col items-center">
        <h1 className="m-0 scale-y-90 transform text-3xl font-extrabold tracking-tighter sm:text-4xl md:text-5xl">
          TOP SELLING
        </h1>

        <ul className="grid w-full grid-cols-1 gap-6 py-6 sm:grid-cols-2 sm:gap-8 sm:py-8 md:grid-cols-3 md:py-10 lg:grid-cols-4">
          {isPending
            ? skeletons.map((_, i) => (
                <li key={i} className="space-y-2">
                  <Skeleton.Input
                    active
                    style={{
                      width: "100%",
                      height: 240,
                      borderRadius: 12,
                    }}
                  />

                  <Skeleton.Input
                    active
                    style={{
                      width: "80%",
                      height: 15,
                      borderRadius: 6,
                      marginTop: 12,
                    }}
                  />

                  <div className="mt-2 flex gap-2">
                    <Skeleton.Input
                      active
                      style={{ width: "60%", height: 15, borderRadius: 6 }}
                    />
                    <Skeleton.Input
                      active
                      style={{
                        width: 20,
                        height: 15,
                        borderRadius: 6,
                        minWidth: 20,
                      }}
                    />
                  </div>

                  <Skeleton.Input
                    active
                    style={{
                      width: 50,
                      height: 15,
                      borderRadius: 6,
                      minWidth: 50,
                    }}
                  />
                </li>
              ))
            : products?.map((p) => (
                <li key={p.id} className="space-y-2 transition-transform hover:scale-105">
                  <Link
                    href={`/product-detail/${makeProductSlug(p.title, p.id)}`}
                    className="text-inherit no-underline"
                  >
                    <div className="relative h-48 w-full overflow-hidden rounded-xl bg-[#f0f0f0] sm:h-56 md:h-60">
                      <Image
                        src={p.productImage}
                        alt={p.title}
                        fill
                        className="rounded-xl object-cover transition-transform hover:scale-110"
                      />
                    </div>
                    <h2 className="mt-2 text-base font-bold line-clamp-2 sm:text-lg">{p.title}</h2>
                    <div className="flex items-center gap-2">
                      <Rate
                        disabled
                        allowHalf
                        defaultValue={Number(p.rating)}
                        className="text-sm sm:text-base"
                      />
                      <span className="ml-1 text-sm sm:ml-3 sm:text-base">{p.rating}/5</span>
                    </div>
                    <h3 className="text-base font-bold sm:text-lg">${p.price}</h3>
                  </Link>
                </li>
              ))}
        </ul>

        <button className="mt-4 cursor-pointer rounded-full border border-[#c0c0c0] px-8 py-2 text-sm font-semibold transition-colors hover:bg-gray-100 sm:px-12 sm:py-3 sm:text-base md:px-15">
          View All
        </button>
      </div>
    </section>
  );
};

export default TopSelling;
