import { configureStore } from "@reduxjs/toolkit";
import { accessibilitySlice } from "./slices/accessibilitySlice";

export const store = configureStore({
  reducer: {
    [accessibilitySlice.name]: accessibilitySlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
