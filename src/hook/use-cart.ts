import { useEffect } from "react";
import { useDispatch, useSelector, type RootState } from "../redux/store";
// redux action
import {
  getCartAction,
  addItemToCartAction,
  updateItemToCartAction,
  removeItemFromCartAction,
} from "../redux/slices/cart";

import type { IAddItemCart, IUpdateItemCart } from "../types/cart";

export const useCart = () => {
  const dispatch = useDispatch();

  const { cart, isLoading, isUpdating, error } = useSelector(
    (state: RootState) => state.cart
  );

  useEffect(() => {
    dispatch(getCartAction());
  }, [dispatch]);

  // Add item to cart
  const addToCart = async (data: IAddItemCart) => {
    try {
      dispatch(addItemToCartAction(data));

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const updateItemQuantityCart = async (data: IUpdateItemCart) => {
    try {
      dispatch(updateItemToCartAction(data));
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const removeItemFromCart = async (productId: string) => {
    try {
      dispatch(removeItemFromCartAction(productId));
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  // Get item quantity in cart
  const getItemQuantity = (productId: string) => {
    const item = cart?.items?.find((item) => item.productId === productId);
    return item?.quantity || 0;
  };

  const isInCart = (productId: string) => {
    return cart?.items?.find((item) => item.productId === productId);
  };

  return {
    // State
    cart,
    isLoading,
    isUpdating,
    error,

    // Actions
    addToCart,
    updateItemQuantityCart,
    removeItemFromCart,

    // Utilities
    isInCart,
    getItemQuantity,
  };
};

export default useCart;
