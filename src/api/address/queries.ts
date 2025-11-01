import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getUserAddressAction,
  saveAddressAction,
  deleteAddressAction,
} from "./actions";
import { AddressInput } from "./dto";
import { Address } from "@prisma/client";
import { queryClient } from "@/components";

export const useGetUserAddress = () =>
  useQuery<Address | null>({
    queryKey: ["user-address"],
    queryFn: getUserAddressAction,
  });

export const useSaveAddress = () =>
  useMutation<Address, Error, AddressInput>({
    mutationKey: ["save-address"],
    mutationFn: saveAddressAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-address"] });
    },
  });

export const useDeleteAddress = () =>
  useMutation<Address, Error>({
    mutationKey: ["delete-address"],
    mutationFn: deleteAddressAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-address"] });
    },
  });
