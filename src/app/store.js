import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../featurs/shopcart/productSlice";
import cartReducer from '../featurs/shopcart/cartSlice';

export const store = configureStore({
  reducer: {
    products: productReducer, // reducer key is products
    cart:cartReducer
  },
});
