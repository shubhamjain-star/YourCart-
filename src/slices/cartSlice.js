import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const loadCart = () => {
  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveCart = (cartItems) => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
};

const initialState = {
  cartItems: loadCart(),
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const exists = state.cartItems.find(
        (item) => item.id === product.id
      );

      if (exists) {
        exists.quantity += 1;

        saveCart(state.cartItems);

        toast.info("Quantity Updated");
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        });

        saveCart(state.cartItems);

        toast.success("Item added successfully!");
      }
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );

      saveCart(state.cartItems);

      toast.success("Item Removed");
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.cartItems.find(
        (item) => item.id === id
      );

      if (item && quantity >= 1) {
        item.quantity = quantity;

        saveCart(state.cartItems);
      }
    },

    clearCart: (state) => {
      state.cartItems = [];

      saveCart([]);

      toast.success("Cart Cleared");
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;