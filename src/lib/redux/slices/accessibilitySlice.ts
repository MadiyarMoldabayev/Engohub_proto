import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FontSize = "sm" | "md" | "lg";
export type Theme = "default" | "dark" | "bw";

interface AccessibilityState {
  enabled: boolean;
  fontSize: FontSize;
  theme: Theme;
  showImages: boolean;
}

const initialState: AccessibilityState = {
  enabled: false,
  fontSize: "sm",
  theme: "bw",
  showImages: true,
};

export const accessibilitySlice = createSlice({
  name: "accessibility",
  initialState,
  reducers: {
    toggleAccessibility: state => {
      state.enabled = !state.enabled;
    },
    setFontSize: (state, action: PayloadAction<FontSize>) => {
      state.fontSize = action.payload;
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    },
    toggleImages: state => {
      state.showImages = !state.showImages;
    },
    resetAccessibility: () => initialState,
  },
});

export const { toggleAccessibility, setFontSize, setTheme, toggleImages, resetAccessibility } =
  accessibilitySlice.actions;

export default accessibilitySlice.reducer;
