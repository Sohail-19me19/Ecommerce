"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

const testimonials = [
  {
    name: "Sarah M.",
    text: "Blown away by the quality and style of Shop.co clothes. The fabric feels premium and the designs are exactly what I was looking for. It’s rare to find online stores that deliver both quality and fashion so consistently.",
  },
  {
    name: "Alex K.",
    text: "Finding clothes that align with my style is easy with Shop.co. The collection is so diverse, and I always end up discovering pieces that make me feel confident. Their sizing guide is accurate and saves me a lot of hassle.",
  },
  {
    name: "James L.",
    text: "Unique and trendy fashion pieces, love it! Every time I order, I receive compliments on my outfits. Shop.co makes it simple to upgrade my wardrobe without spending a fortune or wasting time searching elsewhere.",
  },
  {
    name: "Mona S.",
    text: "Great styles, fast delivery, and excellent service. My last order arrived earlier than expected and the packaging was top-notch. Customer support was responsive and made sure all my queries were answered right away.",
  },
  {
    name: "Daniel W.",
    text: "Shop.co exceeded my expectations. The clothes look exactly like the pictures and feel comfortable to wear all day long. I’ve already recommended it to friends who are now loyal customers as well.",
  },
  {
    name: "Priya R.",
    text: "Finally a place where shopping feels effortless! The categories are well organized, and I can always find something that suits my mood. Their return policy is fair, which makes me shop with full confidence.",
  },
  {
    name: "Michael B.",
    text: "I was skeptical about ordering online, but Shop.co proved me wrong. The shirts fit perfectly, the stitching is solid, and the designs stand out. This has now become my go-to store for all casual wear.",
  },
  {
    name: "Emily J.",
    text: "I love how Shop.co stays on trend without sacrificing comfort. The dresses I bought are stylish yet practical, making them perfect for both work and casual outings. Plus, the delivery tracking is very reliable.",
  },
  {
    name: "Omar A.",
    text: "Affordable fashion that doesn’t compromise on quality. The jackets I bought are warm, stylish, and durable. It’s refreshing to find a store that balances price and quality so well. Definitely ordering again.",
  },
  {
    name: "Sophia L.",
    text: "Shop.co is my favorite discovery of the year. The website is smooth to navigate, checkout is quick, and the delivery is always on time. I appreciate how they keep updating their catalog with fresh designs.",
  },
];

export default function TestimonialsSlider() {
  return (
    <section className="mx-auto mt-8 max-w-6xl px-4 py-8 sm:mt-10 sm:px-6 sm:py-12">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <h1 className="scale-y-90 transform text-3xl font-extrabold tracking-tighter sm:text-4xl md:text-5xl">
          OUR HAPPY CUSTOMERS
        </h1>

        <div className="flex gap-2">
          <button className="custom-prev cursor-pointer rounded-full bg-gray-100 p-2 transition-colors hover:bg-gray-200">
            <BsArrowLeft
              style={{
                strokeWidth: 0.5,
                fontSize: "1.5rem",
                transform: "scaleX(0.7) scaleY(0.8) ",
              }}
              className="sm:text-2xl"
            />
          </button>
          <button className="custom-next cursor-pointer rounded-full bg-gray-100 p-2 transition-colors hover:bg-gray-200">
            <BsArrowRight
              style={{
                strokeWidth: 0.5,
                fontSize: "1.5rem",
                transform: "scaleX(0.7) scaleY(0.8) ",
              }}
              className="sm:text-2xl"
            />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((t, i) => (
          <SwiperSlide key={i}>
            <div className="h-auto min-h-52 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6">
              <div className="mb-3 flex text-base text-yellow-400 sm:text-xl">
                {[...Array(5)].map((_, idx) => (
                  <FaStar key={idx} />
                ))}
              </div>

              <h1 className="mb-2 flex items-center text-base font-bold sm:text-lg">
                {t.name}
                <FaCheckCircle className="ml-1 inline text-green-500" />
              </h1>

              <p className="text-xs text-gray-600 sm:text-sm">{t.text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
