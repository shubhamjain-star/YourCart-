import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const loadWishlist = () => {
  try {
    const stored = localStorage.getItem("wishlist");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveWishlist = (wishlistItems) => {
  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlistItems)
  );
};

const initialState = {
  wishlistItems: loadWishlist(),
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.wishlistItems.find(
        (item) => item.id === product.id
      );

      if (exists) {
        toast.info("Already in Wishlist");
        return;
      }

      state.wishlistItems.push(product);

      saveWishlist(state.wishlistItems);

      toast.success("Added to Wishlist");
    },

    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item.id !== action.payload
      );

      saveWishlist(state.wishlistItems);

      toast.success("Removed from Wishlist");
    },

    clearWishlist: (state) => {
      state.wishlistItems = [];

      saveWishlist([]);

      toast.success("Wishlist Cleared");
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;