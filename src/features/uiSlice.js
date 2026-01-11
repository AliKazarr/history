import { createSlice } from "@reduxjs/toolkit";
const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isMuted: true,
  },
  reducers: {
    toggleMute: (state) => {
      state.isMuted = !state.isMuted;
    },
  },
});
export const { toggleMute } = uiSlice.actions;
export default uiSlice.reducer;
