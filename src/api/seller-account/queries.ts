import { useMutation, useQuery } from "@tanstack/react-query";
import { SellerInput, SellerResponse } from "./dto";
import { addSellerProfileAction, getSellerProfileAction } from "./actions";

export const useAddSellerProfile = () =>
  useMutation<SellerResponse, Error, SellerInput>({
    mutationKey: ["set-seller-profile"],
    mutationFn: async (data) => addSellerProfileAction(data),
  });

export const useGetSellerProfile = () =>
  useQuery({
    queryKey: ["get-seller-profile"],
    queryFn: async () => getSellerProfileAction(),
  });
