import { configureStore } from "@reduxjs/toolkit";
import empireReducer from "../features/empireSlice";
import uiReducer from "../features/uiSlice";
export const store = configureStore({
  reducer: {
    empires: empireReducer,
    ui: uiReducer,
  },
});
