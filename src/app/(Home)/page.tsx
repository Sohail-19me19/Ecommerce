import React from "react";
import {
  Brands,
  CardSlider,
  DressStyle,
  HeroSection,
  NewArrivals,
  TopSelling,
} from "./element";

export default function Home() {
  return (
    <main className="mb-8 bg-[#f9fafb] sm:mb-12 md:mb-30">
      <HeroSection />
      <Brands />
      <NewArrivals />
      <TopSelling />
      <DressStyle />
      <CardSlider />
    </main>
  );
}
