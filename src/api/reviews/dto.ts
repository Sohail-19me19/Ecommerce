import { z } from "zod";

export const createReviewSchema = z.object({
  rating: z
    .number()
    .min(1, "Rating must be at least 1")
    .max(5, "Rating must be at most 5"),
  comment: z
    .string()
    .min(10, "Comment must be at least 10 characters")
    .max(500, "Comment must be at most 500 characters"),
  productId: z.number().int().positive("Product ID is required"),
  userId: z.string().min(1, "User ID is required"),
});

export const updateReviewSchema = z.object({
  id: z.string().min(1, "Review ID is required"),
  rating: z.number().min(1).max(5).optional(),
  comment: z.string().min(10).max(500).optional(),
});

export const getReviewByProductAndUserSchema = z.object({
  productId: z.number().int().positive(),
  userId: z.string().min(1),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>;
export type GetReviewByProductAndUserInput = z.infer<
  typeof getReviewByProductAndUserSchema
>;
