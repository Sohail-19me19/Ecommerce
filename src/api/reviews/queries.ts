import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createReviewAction,
  updateReviewAction,
  deleteReviewAction,
  getReviewByProductAndUserAction,
  getProductReviewsAction,
} from "./actions";
import type { CreateReviewInput, UpdateReviewInput } from "./dto";

// Query keys
export const reviewKeys = {
  all: ["reviews"] as const,
  byProduct: (productId: number) =>
    [...reviewKeys.all, "product", productId] as const,
  byProductAndUser: (productId: number, userId: string) =>
    [...reviewKeys.all, "product", productId, "user", userId] as const,
};

// Create review mutation
export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateReviewInput) => {
      const result = await createReviewAction(input);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.review;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: reviewKeys.byProduct(variables.productId),
      });
      queryClient.invalidateQueries({
        queryKey: reviewKeys.byProductAndUser(
          variables.productId,
          variables.userId,
        ),
      });
    },
  });
}

// Update review mutation
export function useUpdateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: UpdateReviewInput) => {
      const result = await updateReviewAction(input);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.review;
    },
    onSuccess: (review) => {
      queryClient.invalidateQueries({
        queryKey: reviewKeys.byProduct(review!.productId),
      });
      queryClient.invalidateQueries({
        queryKey: reviewKeys.byProductAndUser(
          review!.productId,
          review!.userId,
        ),
      });
    },
  });
}

// Delete review mutation
export function useDeleteReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reviewId: string) => {
      const result = await deleteReviewAction(reviewId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: reviewKeys.all,
      });
    },
  });
}

// Get review by product and user
export function useGetReviewByProductAndUser(
  productId: number,
  userId: string,
) {
  return useQuery({
    queryKey: reviewKeys.byProductAndUser(productId, userId),
    queryFn: async () => {
      const result = await getReviewByProductAndUserAction(productId, userId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.review;
    },
    enabled: !!productId && !!userId,
  });
}

// Get all reviews for a product
export function useGetProductReviews(productId: number) {
  return useQuery({
    queryKey: reviewKeys.byProduct(productId),
    queryFn: async () => {
      const result = await getProductReviewsAction(productId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.reviews;
    },
    enabled: !!productId,
  });
}
