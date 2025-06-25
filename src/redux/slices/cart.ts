import { createSlice, type Dispatch } from "@reduxjs/toolkit";
// utils
import axios, { API_ENDPOINTS } from "../../utils/axios";
// types
import type {
  ICartState,
  IAddItemCart,
  IUpdateItemCart,
} from "../../types/cart";

// ------

const initialState = {
  isLoading: false,
  cart: null,
  userId: "",
  isUpdating: false,
  error: null,
} as ICartState;

const slice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // GET CART ITEMS
    getCartItem: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    getCartItemSuccess: (state, action) => {
      state.isLoading = false;
      state.cart = action.payload;
    },
    getCartItemFailure: (state, action) => {
      state.isLoading = false;
      state.cart = action.payload;
    },
    // ADD ITEM TO CART
    addToCart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    addToCartSuccess: (state) => {
      state.isLoading = false;
      state.error = null;
    },
    addToCartFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // UPDATE QUANTITY ITEM TO CART
    updateItemQuantity: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    updateItemQuantitySuccess: (state) => {
      state.isLoading = false;
      state.error = null;
    },
    updateItemQuantityFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // REMOVE ITEM FROM
    removeItemFromCart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    removeItemFromCartSuccess: (state) => {
      state.isLoading = false;
      state.error = null;
    },
    removeItemFromCartFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

// Reducer
export default slice.reducer;

// Actions
export const {
  getCartItem,
  getCartItemSuccess,
  getCartItemFailure,
  addToCart,
  addToCartSuccess,
  addToCartFailure,
  updateItemQuantity,
  updateItemQuantitySuccess,
  updateItemQuantityFailure,
  removeItemFromCart,
  removeItemFromCartSuccess,
  removeItemFromCartFailure,
} = slice.actions;

// -------
export function getCartAction() {
  return async (dispatch: Dispatch) => {
    dispatch(getCartItem());
    try {
      const response = await axios.get(API_ENDPOINTS.cart.get, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      dispatch(getCartItemSuccess(response.data.data));
    } catch (error) {
      dispatch(getCartItemFailure(error));
    }
  };
}

export function addItemToCartAction(data: IAddItemCart) {
  return async (dispatch: Dispatch) => {
    dispatch(addToCart());

    try {
      const response = await axios.post(API_ENDPOINTS.cart.add, data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      dispatch(addToCartSuccess(response.data.data));
    } catch (error) {
      dispatch(addToCartFailure(error));
    }
  };
}

export function updateItemToCartAction(data: IUpdateItemCart) {
  return async (dispatch: Dispatch) => {
    dispatch(updateItemQuantity());

    try {
      const response = await axios.put(
        API_ENDPOINTS.cart.update(data.productId),
        {
          quantity: data.quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      dispatch(updateItemQuantitySuccess(response.data.data));
    } catch (error) {
      dispatch(updateItemQuantityFailure(error));
    }
  };
}

export function removeItemFromCartAction(productId: string) {
  return async (dispatch: Dispatch) => {
    dispatch(removeItemFromCart());

    try {
      const response = await axios.delete(
        API_ENDPOINTS.cart.remove(productId),
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      dispatch(removeItemFromCartSuccess(response.data.data));
    } catch (error) {
      dispatch(removeItemFromCartFailure(error));
    }
  };
}
