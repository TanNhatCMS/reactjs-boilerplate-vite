import axios from "axios";
// config
import { HOST_API } from "../config-global";

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: HOST_API });

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong"
    )
);

export default axiosInstance;

export const API_ENDPOINTS = {
  auth: {
    me: "/api/auth/me",
    login: "/api/auth/login",
    register: "/api/auth/register",
  },
  product: {
    list: "/api/products",
    details: "/api/products/:id",
    search: "/api/products/search",
  },
  cart: {
    get: "/api/cart",
    add: "/api/cart/add",
    update: (productId: string) => `/api/cart/item/${productId}`,
    remove: (productId: string) => `/api/cart/item/${productId}`,
  },
};
