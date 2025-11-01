"use client";

import { MenuOutlined } from "@ant-design/icons";
import { Role } from "@prisma/client";
import { Button, Drawer, Dropdown, MenuProps, Space } from "antd";
import { Session } from "next-auth";

import Link from "next/link";
import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa";

const MenuBar: React.FC<{ user?: Session["user"] }> = ({ user }) => {
  const [open, setOpen] = useState(false);

  const menuItems: MenuProps["items"] = [
    { label: <Link href="/category/all">All 📦</Link>, key: "0" },
    { label: <Link href="/category/cloth">Clothes 👕</Link>, key: "1" },
    { label: <Link href="/category/shoes">Shoes 👟</Link>, key: "2" },
    { label: <Link href="/category/watch">Watch ⌚</Link>, key: "3" },
    { label: <Link href="/category/mobile">Mobile 📱</Link>, key: "4" },
  ];

  const Links = (
    <Space size="large" direction="horizontal">
      <Dropdown menu={{ items: menuItems }}>
        <span className="flex items-center gap-1 hover:cursor-pointer">
          <span className="leading-none">Category</span>
          <FaAngleDown className="translate-y-[2.5px]" />
        </span>
      </Dropdown>
      {user?.role === Role.USER ? (
        <Link href="/sell-on-shop.co" className="text-inherit">
          Sell on shop.co
        </Link>
      ) : (
        <Link href="/my-store">My Store</Link>
      )}
    </Space>
  );

  return (
    <>
      <div className="hidden md:flex">{Links}</div>

      <div className="md:hidden">
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setOpen(true)}
        />
      </div>

      <Drawer
        placement="left"
        open={open}
        onClose={() => setOpen(false)}
        title="Menu"
      >
        <div className="flex flex-col gap-4">{Links}</div>
      </Drawer>
    </>
  );
};

export default MenuBar;
