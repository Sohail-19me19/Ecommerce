"use client";

import { useCreateReview } from "@/api/reviews/queries";
import { createReviewSchema } from "@/api/reviews/dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { App, Rate } from "antd";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function ReviewPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const { message } = App.useApp();

  const productId = searchParams.get("productId");

  const { mutateAsync: createReview, isPending } = useCreateReview();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createReviewSchema),
    defaultValues: {
      rating: 0,
      comment: "",
      productId: Number(productId),
      userId: session?.user?.id || "",
    },
  });

  const rating = watch("rating");

  useEffect(() => {
    if (session?.user?.id) {
      setValue("userId", session.user.id);
    }
  }, [session, setValue]);

  useEffect(() => {
    if (!productId) {
      message.error("Product ID is missing");
      router.push("/orders");
    }
  }, [productId, router, message]);

  const onSubmit = async (data: any) => {
    try {
      await createReview(data);
      message.success("Review submitted successfully!");
      router.push("/orders");
    } catch (error: any) {
      message.error(error.message || "Failed to submit review");
    }
  };

  if (!session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold">
            Please sign in to leave a review
          </h1>
          <Link
            href="/api/auth/signin"
            className="rounded-full bg-black px-8 py-3 text-white transition hover:bg-gray-800"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-white px-4 py-6 sm:px-8 sm:py-8 md:px-12 lg:px-20 lg:py-10">
      <div className="mb-6">
        <Link href="/orders" className="text-sm text-gray-600 transition-colors hover:text-black sm:text-base">
          ← Back to Orders
        </Link>
      </div>

      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl md:text-4xl">Write a Review</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Rating */}
          <div>
            <label className="mb-2 block text-base font-semibold sm:text-lg">
              Rating <span className="text-red-500">*</span>
            </label>
            <Rate
              value={rating}
              onChange={(value) => setValue("rating", value)}
              style={{ fontSize: 28 }}
              className="sm:text-3xl md:text-4xl"
            />
            {errors.rating && (
              <p className="mt-1 text-xs text-red-500 sm:text-sm">
                {errors.rating.message}
              </p>
            )}
          </div>

          {/* Comment */}
          <div>
            <label className="mb-2 block text-base font-semibold sm:text-lg">
              Your Review <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register("comment")}
              rows={6}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-black focus:ring-2 focus:ring-black focus:outline-none sm:p-4 sm:text-base"
              placeholder="Share your experience with this product..."
            />
            {errors.comment && (
              <p className="mt-1 text-xs text-red-500 sm:text-sm">
                {errors.comment.message}
              </p>
            )}
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Minimum 10 characters, maximum 500 characters
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 rounded-full bg-black py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:py-4 sm:text-base"
            >
              {isPending ? "Submitting..." : "Submit Review"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/orders")}
              className="flex-1 rounded-full border-2 border-gray-300 py-3 text-sm font-semibold transition-colors hover:border-black sm:py-4 sm:text-base"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
