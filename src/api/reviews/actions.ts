"use server";

import { db } from "@/db";
import { auth } from "@/libs";
import { revalidatePath } from "next/cache";
import {
  createReviewSchema,
  updateReviewSchema,
  type CreateReviewInput,
  type UpdateReviewInput,
} from "./dto";
import { updateProductAverageRating } from "@/helpers/rating-calculator";

export async function createReviewAction(input: CreateReviewInput) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    // Verify the user is the one creating the review
    if (session.user.id !== input.userId) {
      throw new Error("Unauthorized to create review for another user");
    }

    // Validate input
    const validatedData = createReviewSchema.parse(input);

    // Check if user has purchased this product
    const hasPurchased = await db.purchaseProduct.findFirst({
      where: {
        userId: validatedData.userId,
        productId: validatedData.productId,
      },
    });

    if (!hasPurchased) {
      throw new Error("You can only review products you have purchased");
    }

    // Check if review already exists
    const existingReview = await db.review.findUnique({
      where: {
        productId_userId: {
          productId: validatedData.productId,
          userId: validatedData.userId,
        },
      },
    });

    if (existingReview) {
      throw new Error("You have already reviewed this product");
    }

    // Create review
    const review = await db.review.create({
      data: validatedData,
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        product: {
          select: {
            title: true,
          },
        },
      },
    });

    await updateProductAverageRating(validatedData.productId);

    revalidatePath("/orders");
    revalidatePath(`/product/${validatedData.productId}`);

    return { success: true, review };
  } catch (error: any) {
    console.error("Error creating review:", error);
    return {
      success: false,
      error: error.message || "Failed to create review",
    };
  }
}

export async function updateReviewAction(input: UpdateReviewInput) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    // Validate input
    const validatedData = updateReviewSchema.parse(input);

    // Check if review exists and belongs to user
    const existingReview = await db.review.findUnique({
      where: { id: validatedData.id },
    });

    if (!existingReview) {
      throw new Error("Review not found");
    }

    if (existingReview.userId !== session.user.id) {
      throw new Error("Unauthorized to update this review");
    }

    // Update review
    const review = await db.review.update({
      where: { id: validatedData.id },
      data: {
        ...(validatedData.rating && { rating: validatedData.rating }),
        ...(validatedData.comment && { comment: validatedData.comment }),
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        product: {
          select: {
            title: true,
          },
        },
      },
    });

    await updateProductAverageRating(existingReview.productId);

    revalidatePath("/orders");
    revalidatePath(`/product/${existingReview.productId}`);

    return { success: true, review };
  } catch (error: any) {
    console.error("Error updating review:", error);
    return {
      success: false,
      error: error.message || "Failed to update review",
    };
  }
}

export async function deleteReviewAction(reviewId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    // Check if review exists and belongs to user
    const existingReview = await db.review.findUnique({
      where: { id: reviewId },
    });

    if (!existingReview) {
      throw new Error("Review not found");
    }

    if (existingReview.userId !== session.user.id) {
      throw new Error("Unauthorized to delete this review");
    }

    await db.review.delete({
      where: { id: reviewId },
    });

    await updateProductAverageRating(existingReview.productId);

    revalidatePath("/orders");
    revalidatePath(`/product/${existingReview.productId}`);

    return { success: true };
  } catch (error: any) {
    console.error("Error deleting review:", error);
    return {
      success: false,
      error: error.message || "Failed to delete review",
    };
  }
}

export async function getReviewByProductAndUserAction(
  productId: number,
  userId: string,
) {
  try {
    const review = await db.review.findUnique({
      where: {
        productId_userId: {
          productId,
          userId,
        },
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return { success: true, review };
  } catch (error: any) {
    console.error("Error fetching review:", error);
    return { success: false, error: error.message || "Failed to fetch review" };
  }
}

export async function getProductReviewsAction(productId: number) {
  try {
    const reviews = await db.review.findMany({
      where: { productId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return { success: true, reviews };
  } catch (error: any) {
    console.error("Error fetching reviews:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch reviews",
    };
  }
}
