import React from "react";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaPinterest,
} from "react-icons/fa";
import Image from "next/image";
import { Input } from "antd";
import { MailOutlined } from "@ant-design/icons";
import Link from "next/link";

const paymentCard = [
  "/images/visa.png",
  "/images/master.png",
  "/images/paypal.png",
  "/images/applepay.png",
  "/images/googlepay.png",
];

const footerLinks = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#f0f0f0]">
      <div className="mx-auto flex max-w-full -translate-y-12 flex-col items-center gap-6 rounded-2xl bg-black px-6 py-6 text-white sm:-translate-y-16 sm:max-w-5xl sm:px-10 sm:py-8 lg:max-w-6xl lg:flex-row lg:justify-between lg:px-15">
        <h1 className="tranfrom m-0 scale-y-90 text-center text-2xl font-extrabold sm:text-3xl lg:text-left lg:text-4xl">
          STAY UP TO DATE ABOUT <br /> OUR LATEST OFFERS
        </h1>
        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:max-w-xs lg:items-end">
          <Input
            type="email"
            prefix={<MailOutlined className="text-[#606060]" />}
            placeholder="Enter your email address"
            className="h-10 w-full rounded-full bg-white px-4 py-2 text-sm text-black outline-none sm:h-11 sm:px-5 sm:text-base"
          />
          <button className="flex h-10 w-full items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-gray-200 sm:h-11 sm:px-6 sm:text-base">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 sm:pb-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="mb-3 text-xl font-extrabold sm:text-2xl">SHOP.CO</h3>
            <p className="mb-4 text-sm text-gray-600 sm:text-base">
              We have clothes that suit your style and which you're proud to
              wear. From women to men.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {[FaTwitter, FaFacebook, FaInstagram, FaPinterest].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="rounded-full bg-black p-2 text-white transition-transform hover:scale-110"
                  >
                    <Icon className="text-sm sm:text-base" />
                  </a>
                ),
              )}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="mb-3 text-sm font-bold sm:text-base">{section.title}</h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-xs text-[#606060] transition-colors hover:text-black sm:text-sm">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-300 pt-6 sm:mt-10 sm:flex-row">
          <p className="text-xs text-gray-500 sm:text-sm">
            Shop.co © 2000–2023, All Rights Reserved
          </p>
          <div className="flex gap-2 sm:gap-3">
            {paymentCard.map((image) => (
              <div
                key={image}
                className="flex h-7 w-10 items-center justify-center rounded-lg bg-white sm:h-8 sm:w-12"
              >
                <Image src={image} alt="card-image" width={25} height={18} className="h-auto w-full max-w-[20px] sm:max-w-[25px]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
