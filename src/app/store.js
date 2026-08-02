import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../slices/cartSlice";
import wishlistReducer from "../slices/wishlistSlice";
import themeReducer from "../slices/themeSlice"
import authSliceReducer from "../slices/authSlice"

const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    theme: themeReducer,
    auth: authSliceReducer
  },
});

export default store;