import z from "zod";

export const SellerSchema = z.object({
  image: z
    .any()
    .transform((input) => {
      if (input instanceof File) return input as File;
      if (typeof (input as any)?.item === "function") {
        return ((input as FileList)?.item(0) as File) ?? null;
      }
      if (Array.isArray(input) && input.length > 0)
        return (input[0] as File) ?? null;
      return null;
    })
    .refine((file) => file instanceof File, {
      message: "Image file is required",
    }),
  storeName: z.string().min(3, "Store name is too short"),
  phone: z.string().min(6, "Invalid phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  country: z.string().min(2, "Country is required"),
  bankAccount: z.string().optional(),
  description: z.string().optional(),
});

export type SellerInput = z.infer<typeof SellerSchema>;

export interface SellerResponse {
  success: true;
  role: string;
}
