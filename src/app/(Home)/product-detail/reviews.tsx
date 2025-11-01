"use client";
import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { useGetProductReviews } from "@/api/reviews/queries";
import { Rate } from "antd";

const Reviews = ({ productId }: { productId: number }) => {
  const [showAll, setShowAll] = useState(false);
  const { data: reviews, isLoading } = useGetProductReviews(productId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <p className="text-gray-500">Loading reviews...</p>
      </div>
    );
  }

  if (!reviews || reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10">
        <p className="mb-4 text-lg text-gray-500">No reviews yet</p>
        <p className="text-sm text-gray-400">
          Be the first to review this product!
        </p>
      </div>
    );
  }

  const visibleData = showAll ? reviews : reviews.slice(0, 6);

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        <span className="text-lg text-gray-600">
          ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {visibleData.map((review) => (
          <div
            key={review.id}
            className="h-auto min-h-52 overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-3">
              <Rate value={review.rating} disabled style={{ fontSize: 18 }} />
            </div>

            <h1 className="mb-2 flex items-center text-lg font-bold">
              {review.user.name || "Anonymous"}
              <FaCheckCircle className="ml-1 inline text-green-500" />
            </h1>

            <p className="mb-3 text-sm text-gray-600">{review.comment}</p>

            <p className="text-xs text-gray-400">
              Posted on {new Date(review.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {reviews.length > 6 && !showAll && (
        <div className="mt-5 flex justify-center">
          <button
            className="mt-4 cursor-pointer rounded-full border-1 border-[#e0e0e0] px-10 py-3 font-semibold transition hover:bg-gray-50"
            onClick={() => setShowAll(true)}
          >
            Load More Reviews ({reviews.length - 6} more)
          </button>
        </div>
      )}

      {showAll && reviews.length > 6 && (
        <div className="mt-5 flex justify-center">
          <button
            className="mt-4 cursor-pointer rounded-full border-1 border-[#e0e0e0] px-10 py-3 font-semibold transition hover:bg-gray-50"
            onClick={() => setShowAll(false)}
          >
            Show Less
          </button>
        </div>
      )}
    </div>
  );
};

export default Reviews;
