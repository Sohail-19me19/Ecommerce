import { useQuery } from "@tanstack/react-query";
import { getUserPurchasesAction } from "./actions";
import { PurchaseWithProduct } from "./dto";

export const useGetUserPurchases = () =>
  useQuery<PurchaseWithProduct[]>({
    queryKey: ["user-purchases"],
    queryFn: getUserPurchasesAction,
  });
