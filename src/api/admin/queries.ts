import { useMutation } from "@tanstack/react-query";
import { rejectProductAction } from "./actions";
import { queryClient } from "@/components";

export const useRejectProduct = () =>
  useMutation<{ success: true }, Error, { id: number; reason: string }>({
    mutationKey: ["reject-product"],
    mutationFn: async (data) => rejectProductAction(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["my-products"] });
    },
  });
