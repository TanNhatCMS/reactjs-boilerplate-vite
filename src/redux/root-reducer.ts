import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
// slices
import productReducer from "./slices/product";
import cartReducer from "./slices/cart";

// ----------------------------------------------------------------------

export const rootPersistConfig = {
  key: "root",
  storage,
  keyPrefix: "redux-",
  whitelist: [],
};

const productPersistConfig = {
  key: "product",
  storage,
  keyPrefix: "redux-",
  whitelist: [],
};

const cartPersistConfig = {
  key: "cart",
  storage,
  keyPrefix: "redux-",
  whitelist: [],
};

export const rootReducer = combineReducers({
  product: persistReducer(productPersistConfig, productReducer),
  cart: persistReducer(cartPersistConfig, cartReducer),
});
