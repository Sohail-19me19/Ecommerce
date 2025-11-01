import { useMutation, useQuery } from "@tanstack/react-query";
import {
  AddProductAction,
  deleteProductAction,
  editStatusAction,
  getProductsAction,
  updateProductPriceAction,
} from "./actions";
import {
  EditStatusInput,
  GetProductsInput,
  ProductInput,
  updatePriceInput,
} from "./dto";
import { Product } from "@prisma/client";
import { queryClient } from "@/components";

export const useAddProduct = () =>
  useMutation<{ success: true }, Error, ProductInput>({
    mutationKey: ["add-product"],
    mutationFn: async (data) => AddProductAction(data),
  });

export const useGetProducts = (args: GetProductsInput) =>
  useQuery({
    queryKey: ["products", args.status, args.sortBy],
    queryFn: () => getProductsAction(args),
  });

export const useEditStatus = () =>
  useMutation<Product, Error, EditStatusInput>({
    mutationKey: ["edit-status"],
    mutationFn: async (data) => editStatusAction(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });

export const useDeleteProduct = () =>
  useMutation<Product, Error, number>({
    mutationKey: ["delete-product"],
    mutationFn: async (id) => deleteProductAction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["my-products"] });
    },
  });

export const useUpdateProductPrice = () =>
  useMutation<Product, Error, updatePriceInput>({
    mutationKey: ["update-price"],
    mutationFn: async (data) => await updateProductPriceAction(data),
  });
