import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getUserPaymentMethodAction,
  deletePaymentMethodAction,
} from "./actions";
import { PaymentMethod } from "@prisma/client";
import { queryClient } from "@/components";

export const useGetUserPaymentMethod = () =>
  useQuery<PaymentMethod | null>({
    queryKey: ["user-payment-method"],
    queryFn: getUserPaymentMethodAction,
  });

export const useDeletePaymentMethod = () =>
  useMutation<PaymentMethod, Error>({
    mutationKey: ["delete-payment-method"],
    mutationFn: deletePaymentMethodAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-payment-method"] });
    },
  });
