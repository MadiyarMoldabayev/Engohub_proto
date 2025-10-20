import { createSlice } from "@reduxjs/toolkit";

interface AdminState {
  isAuth: boolean;
}

const initialState: AdminState = {
  isAuth: false,
};

export const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    login: (state, _) => {
      state.isAuth = true;
    },
    logout: (state, _) => {
      state.isAuth = false;
    },
  },
});

export const { login, logout } = adminSlice.actions;
export default adminSlice.reducer;
