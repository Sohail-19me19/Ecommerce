"use client";
import {
  useGetCart,
  useRemoveFromCart,
  useUpdateCartQuantity,
} from "@/api/cart";

import { DeleteOutlined, TagOutlined } from "@ant-design/icons";

import { App, Input } from "antd";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";

const Cart = () => {
  const { data: cartProducts, isLoading } = useGetCart();
  const { mutateAsync: removeCart } = useRemoveFromCart();
  const { mutateAsync: updateQuantity } = useUpdateCartQuantity();

  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const { message } = App.useApp();

  useEffect(() => {
    if (cartProducts && cartProducts.length > 0) {
      const initial = cartProducts.reduce(
        (acc, item) => {
          acc[item.id] = item.quantity;
          return acc;
        },
        {} as Record<number, number>,
      );
      setQuantities(initial);
    }
  }, [cartProducts]);

  const handleRemove = (id: number) => {
    removeCart(id);
    message.success("This item is removed sucessfully");
  };

  const increment = (id: number) => {
    setQuantities((prev) => {
      const newQuantity = (prev[id] || 0) + 1;

      updateQuantity({ id, quantity: newQuantity }).catch(() => {
        setQuantities((prevRollback) => ({ ...prevRollback, [id]: prev[id] }));
      });

      return { ...prev, [id]: newQuantity };
    });
  };

  const decrement = (id: number) => {
    setQuantities((prev) => {
      const newQuantity = prev[id] > 1 ? prev[id] - 1 : 1;

      updateQuantity({ id, quantity: newQuantity }).catch(() => {
        setQuantities((prevRollback) => ({ ...prevRollback, [id]: prev[id] }));
      });

      return { ...prev, [id]: newQuantity };
    });
  };

  // Modern Stripe Checkout - Direct redirect to checkout URL
  const handleCheckout = async () => {
    try {
      setIsCheckoutLoading(true);

      // Prepare cart items with updated quantities
      const itemsForCheckout = cartProducts?.map((item) => ({
        ...item,
        quantity: quantities[item.id] || item.quantity,
      }));

      // Call your API to create Stripe session
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: itemsForCheckout }),
      });

      const data = await response.json();

      if (data.error) {
        message.error(data.error);
        return;
      }

      // Redirect directly to Stripe Checkout URL
      if (data.url) {
        window.location.href = data.url;
      } else {
        message.error("Failed to create checkout session");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      message.error("Something went wrong. Please try again.");
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  const subtotal =
    cartProducts?.reduce(
      (sum, item) =>
        sum +
        Number(item.product.price) * (quantities[item.id] || item.quantity),
      0,
    ) ?? 0;
  const discount = subtotal * 0.2;
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  if (isLoading) return <div className="h-screen">Loading...</div>;
  if (!cartProducts?.length)
    return (
      <div className="flex h-screen items-center justify-center">
        Your cart is empty.
      </div>
    );

  return (
    <section className="mb-8 flex flex-col bg-white px-4 sm:mb-12 md:mb-30 md:px-8 lg:px-20">
      <span className="flex items-center gap-2 border-t border-[#e0e0e0] py-4 text-sm text-[#808080] sm:text-base">
        <Link href="/" className="text-inherit hover:text-[#111111]">
          Home
        </Link>
        <span className="scale-y-160 transform">&gt;</span>
        Cart
      </span>
      <h1 className="mb-6 scale-y-90 transform text-3xl font-extrabold tracking-tighter sm:mb-8 sm:text-4xl md:text-5xl">
        YOUR CART
      </h1>
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
        <div className="flex-2 flex flex-col divide-y divide-[#f0f0f0] rounded-2xl p-4 shadow sm:p-6 md:p-10">
          {cartProducts.map((item) => (
            <div key={item.id} className="flex flex-col gap-4 py-4 sm:flex-row sm:gap-6 sm:py-5 md:gap-10">
              <div className="relative h-32 w-full rounded-xl bg-[#f0f0f0] sm:h-40 sm:w-40">
                <Image
                  src={item.product.productImage}
                  alt="cart-item"
                  fill
                  className="rounded-xl object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 text-lg font-semibold sm:text-xl md:text-2xl">
                  <h1 className="flex-1 line-clamp-2">{item.product.title}</h1>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="flex-shrink-0 cursor-pointer rounded-lg px-2 py-1 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                  >
                    <DeleteOutlined />
                  </button>
                </div>
                <p className="mt-2 text-sm font-semibold sm:text-base md:text-lg">
                  Size:{" "}
                  <span className="text-sm font-normal text-[#808080] md:text-base">
                    {item.size}
                  </span>
                </p>
                <p className="text-sm font-semibold sm:text-base md:text-lg">
                  Color:{" "}
                  <span className="text-sm font-normal text-[#808080] md:text-base">
                    {item.color}
                  </span>
                </p>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-lg font-semibold sm:text-xl">
                    ${item.product.price}
                  </span>
                  <div className="flex items-center justify-center gap-6 rounded-full bg-[#f0f0f0] px-6 py-2 text-lg sm:gap-8 sm:px-8 md:gap-10 md:px-10 md:text-xl">
                    <button
                      onClick={() => decrement(item.id)}
                      className="cursor-pointer font-bold transition-transform hover:scale-125"
                    >
                      -
                    </button>
                    <span className="min-w-[2rem] text-center">{quantities[item.id]}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="cursor-pointer font-bold transition-transform hover:scale-125"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex justify-between border-t border-[#f0f0f0] py-3 text-base font-bold tracking-wide sm:text-lg md:text-xl">
                  <span>Total</span>
                  <span>
                    ${(Number(item.product.price) * quantities[item.id]).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sticky top-20 h-fit flex-1 rounded-2xl p-6 shadow sm:p-8 md:p-10">
          <h1 className="mb-4 text-xl font-bold sm:text-2xl">Order Summary</h1>
          <h3 className="flex justify-between py-2 text-base sm:text-lg md:text-xl">
            <span className="text-[#808080]">Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </h3>
          <h3 className="flex justify-between py-2 text-base sm:text-lg md:text-xl">
            <span className="text-[#808080]">Discount (-20%)</span>
            <span className="font-semibold text-red-500">-${discount.toFixed(2)}</span>
          </h3>
          <h3 className="flex justify-between py-2 text-base sm:text-lg md:text-xl">
            <span className="text-[#808080]">Delivery Fee</span>
            <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
          </h3>
          <h3 className="mt-4 flex justify-between border-t border-[#e0e0e0] py-2 text-base sm:text-lg md:text-xl">
            <span className="text-[#808080]">Total </span>
            <span className="font-semibold">${total.toFixed(2)}</span>
          </h3>
          <div className="mt-6 flex flex-col gap-2 sm:mt-8 md:mt-10 md:flex-row md:items-center">
            <div className="flex-1 rounded-full bg-[#f0f0f0] px-3 py-2 md:px-4 md:py-3">
              <Input
                type="text"
                placeholder="Add Promo code"
                prefix={<TagOutlined className="text-lg text-[#a0a0a0] md:text-xl" />}
                className="border-none bg-transparent text-sm ring-0 outline-none md:text-base"
              />
            </div>
            <button
              onClick={() => message.error("Invalid PromoCode")}
              className="cursor-pointer rounded-full bg-[#111111] px-4 py-2 text-sm text-white transition-colors hover:bg-gray-800 sm:px-6 sm:py-3 sm:text-base"
            >
              Apply
            </button>
          </div>
          <button
            onClick={handleCheckout}
            disabled={isCheckoutLoading}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:mt-5 sm:py-4 sm:text-base"
          >
            {isCheckoutLoading ? "Processing..." : "Go to Checkout"}
            {!isCheckoutLoading && <FaArrowRight />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Cart;
