"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaCheckCircle } from "react-icons/fa";
import { useEffect } from "react";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    // Optionally verify the session on the client side
    if (sessionId) {
      console.log("Payment completed with session:", sessionId);
    }
  }, [sessionId]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md rounded-lg bg-white p-6 text-center shadow-lg sm:p-8 md:p-10">
        <FaCheckCircle className="mx-auto mb-4 text-5xl text-green-500 sm:text-6xl" />
        <h1 className="mb-4 text-2xl font-bold text-gray-800 sm:text-3xl">
          Payment Successful!
        </h1>
        <p className="mb-6 text-sm text-gray-600 sm:text-base">
          Thank you for your purchase. Your order has been confirmed and will be
          processed shortly.
        </p>
        {sessionId && (
          <p className="mb-6 text-xs text-gray-500 sm:text-sm">
            Order Reference: {sessionId.slice(-10)}
          </p>
        )}
        <div className="flex flex-col gap-3">
          <Link
            href="/orders"
            className="inline-block rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 sm:px-8 sm:py-3 sm:text-base"
          >
            View My Orders
          </Link>
          <Link
            href="/"
            className="inline-block rounded-full border-2 border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-400 sm:px-8 sm:py-3 sm:text-base"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
