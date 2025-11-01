import Image from "next/image";
import Link from "next/link";
import React from "react";

const HeroSection = () => {
  const data = [
    { amount: 200, text: "International Brands" },
    { amount: 2000, text: "High-Quality Products" },
    { amount: 30000, text: "Happy Customers" },
  ];
  return (
    <section className="bg-gray-50">
      <div className="container mx-auto flex flex-col items-center gap-8 px-4 py-6 sm:px-6 md:flex-row md:px-8 lg:px-24 lg:py-10">
        <div className="flex flex-1 flex-col text-center md:mt-10 md:text-left">
          <h1 className="scale-y-90 transform text-3xl font-extrabold leading-tight tracking-tighter text-[#111111] sm:text-4xl md:text-5xl lg:text-6xl">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>
          <p className="mt-3 text-sm text-gray-600 sm:text-base md:text-justify lg:text-[1rem]">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <div className="py-6 md:py-10">
            <Link
              href="/category/all"
              className="inline-block rounded-full bg-[#111111] px-8 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-gray-900 hover:shadow-lg sm:px-12 sm:py-4 sm:text-base md:px-15"
            >
              Shop Now
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {data.map((value) => (
              <div key={value.text}>
                <h3
                  style={{ fontFamily: "cursive" }}
                  className="text-2xl font-medium sm:text-3xl md:text-4xl"
                >
                  {value.amount}+
                </h3>
                <p className="mt-1 text-xs text-gray-500 sm:text-sm md:text-base">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1">
          <div className="relative w-full">
            <Image
              src="/images/hero.png"
              alt="Fashion Models"
              width={600}
              height={600}
              className="mx-auto h-auto w-full max-w-full object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
