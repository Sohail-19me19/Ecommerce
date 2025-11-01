import { useMutation, useQuery } from "@tanstack/react-query";
import {
  addToCartAction,
  clearCartNotificationsAction,
  getCartAction,
  removeFromCartAction,
  updateCartQuantityAction,
} from "./actions";
import { AddCartInput, CartWithProduct, UpdateCartInput } from "./dto";
import { Cart } from "@prisma/client";
import { queryClient } from "@/components";

export const useAddToCart = () =>
  useMutation<{ success: true }, Error, AddCartInput>({
    mutationKey: ["add-cart"],
    mutationFn: (data) => addToCartAction(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

export const useGetCart = () =>
  useQuery<CartWithProduct[]>({
    queryKey: ["cart"],
    queryFn: getCartAction,
  });

export const useUpdateCartQuantity = () =>
  useMutation<Cart, Error, UpdateCartInput>({
    mutationKey: ["update-cart"],
    mutationFn: (data) => updateCartQuantityAction(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

export const useRemoveFromCart = () =>
  useMutation<Cart, Error, number>({
    mutationKey: ["remove-cart"],
    mutationFn: (id) => removeFromCartAction(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

export const useUpdateCartNotificationClear = () =>
  useMutation<{ success: true }, Error>({
    mutationKey: ["clear-cart-notifications"],
    mutationFn: clearCartNotificationsAction,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
