import React from "react";

const DressStyle = () => {
  const cards = [
    {
      title: "Casual",
      image: "/images/casual.png",
      className: "bg-[url(/images/casual.png)] col-span-2",
    },
    {
      title: "Formal",
      image: "/images/formal.png",
      className: "bg-[url(/images/formal.png)] col-span-3",
    },
    {
      title: "Party",
      image: "/images/party.png",
      className: "bg-[url(/images/party.png)] col-span-3",
    },
    {
      title: "Gym",
      image: "/images/gym.png",
      className: "bg-[url(/images/gym.png)] col-span-2",
    },
  ];
  return (
    <section className="mt-8 px-4 sm:mt-12 sm:px-6 md:mt-15 md:px-12 lg:px-20">
      <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#f0f0f0] p-6 sm:grid-cols-2 sm:gap-5 sm:p-8 md:grid-cols-5 md:p-12 lg:p-15">
        <h1 className="col-span-1 mb-6 scale-y-90 transform text-center text-3xl font-extrabold tracking-tighter sm:text-4xl md:col-span-5 md:mb-10 md:text-5xl">
          BROWSE BY DRESS STYLE
        </h1>
        {cards.map((card) => (
          <div
            key={card.title}
            className={`h-48 rounded-xl bg-white bg-contain bg-right bg-no-repeat p-4 transition-transform hover:scale-105 sm:h-56 md:h-65 md:p-5 ${card.className.includes("col-span-2") ? "sm:col-span-1 md:col-span-2" : ""} ${card.className.includes("col-span-3") ? "sm:col-span-1 md:col-span-3" : ""}`}
          >
            <h1 className="text-xl font-bold sm:text-2xl">{card.title}</h1>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DressStyle;
