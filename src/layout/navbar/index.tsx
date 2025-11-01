"use client";

import React from "react";
import { Badge, Space } from "antd";
import { SearchOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import MenuBar from "./menubar";
import ProfielDrawer from "./profile-drawer";
import Link from "next/link";

import { Session } from "next-auth";
import { BiLogIn } from "react-icons/bi";
import { useGetCart } from "@/api/cart";

const NavBar = ({ user }: { user?: Session["user"] }) => {
  const { data: cartProducts = [] } = useGetCart();

  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between gap-2 bg-white px-4 py-3 shadow-sm sm:px-6 md:justify-around md:gap-4 md:px-8 lg:px-20">
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="md:hidden">
          <MenuBar user={user} />
        </div>
        <Link
          href="/"
          className="tranform scale-y-90 text-xl font-extrabold text-[#111111] transition-transform hover:scale-95 sm:text-2xl md:text-3xl lg:text-4xl"
        >
          SHOP.CO
        </Link>
        <div className="hidden md:block">
          <MenuBar user={user} />
        </div>
      </div>

      <Space className="hidden max-w-md flex-1 rounded-full bg-[#f0f0f0] px-3 py-2 md:flex md:px-5 md:py-3">
        <SearchOutlined className="text-[#606060]" />
        <input 
          type="text" 
          placeholder="Search..." 
          className="w-full bg-transparent outline-none placeholder:text-gray-400"
        />
      </Space>

      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        <Link href="/cart" className="relative text-xl text-inherit transition-transform hover:scale-110 md:text-2xl">
          <Badge
            count={cartProducts?.length || 0}
            color="red"
            size="small"
            offset={[6, -2]}
            showZero={false}
          >
            <ShoppingCartOutlined
              className={`text-xl text-[#111111] transition-transform duration-200 md:text-2xl ${cartProducts?.length > 0 ? "scale-110" : "scale-100"}`}
            />
          </Badge>
        </Link>
        {!user ? (
          <Link
            href="/sign-in"
            className="flex items-center gap-1 text-sm font-semibold text-[#111111] transition-colors hover:text-gray-600 sm:gap-2 sm:text-base md:text-lg"
          >
            <BiLogIn className="text-lg sm:text-xl md:text-[1.5rem]" />
            <span className="hidden sm:inline">Sign In</span>
          </Link>
        ) : (
          <ProfielDrawer user={user} />
        )}
      </div>
    </header>
  );
};

export default NavBar;
