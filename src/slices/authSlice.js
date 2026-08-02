import { createSlice } from "@reduxjs/toolkit";

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const initialState = {
  isAuthenticated: !!currentUser,
  user: currentUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;

      localStorage.setItem(
        "currentUser",
        JSON.stringify(action.payload)
      );
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;

      localStorage.removeItem("currentUser");
    },

    updateProfile: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload,
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(state.user)
      );
    },
  },
});

export const { login, logout, updateProfile } = authSlice.actions;

export default authSlice.reducer;