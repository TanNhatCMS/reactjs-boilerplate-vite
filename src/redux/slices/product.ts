import { createSlice, type Dispatch } from "@reduxjs/toolkit";
// utils
import axios, { API_ENDPOINTS } from "../../utils/axios";
// types
import type { IProductState } from "../../types/product";

// ----------------------------------------------------------------------

const initialState = {
  isLoading: false,
  products: [],
  product: null,
  error: null,
} as IProductState;

const slice = createSlice({
  name: "product",
  initialState,
  reducers: {
    // GET ALL PRODUCTS
    getProducts: (state) => {
      state.isLoading = true;
    },
    getProductsSuccess: (state, action) => {
      state.isLoading = false;
      state.products = action.payload;
    },
    getProductsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // GET PRODUCT
    getProduct: (state) => {
      state.isLoading = true;
    },
    getProductSuccess: (state, action) => {
      state.isLoading = false;
      state.product = action.payload;
    },
    getProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // CREATE PRODUCT
    createProduct: (state) => {
      state.isLoading = true;
    },
    createProductSuccess: (state, action) => {
      state.isLoading = false;
      state.products.push(action.payload);
    },
    createProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // UPDATE PRODUCT
    updateProduct: (state) => {
      state.isLoading = true;
    },
    updateProductSuccess: (state, action) => {
      state.isLoading = false;
      state.products = state.products.map((product) =>
        product.product_id === action.payload.product_id
          ? action.payload
          : product
      );
    },
    updateProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

// Reducer
export default slice.reducer;

// Actions
export const {
  getProducts,
  getProductsSuccess,
  getProductsFailure,
  getProduct,
  getProductSuccess,
  getProductFailure,
  createProduct,
  createProductSuccess,
  createProductFailure,
  updateProduct,
  updateProductSuccess,
  updateProductFailure,
} = slice.actions;

// ----------------------------------------------------------------------

export function getProductsAction() {
  return async (dispatch: Dispatch) => {
    dispatch(getProducts());
    try {
      const response = await axios.get(API_ENDPOINTS.product.list, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      dispatch(getProductsSuccess(response.data));
    } catch (error) {
      dispatch(getProductsFailure(error));
    }
  };
}
