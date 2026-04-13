import { configureStore } from "@reduxjs/toolkit";

import productCartReducer from "./productCartSlice";
export const store = configureStore({
  reducer: {
    productCartReducer: productCartReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootStateCustom = ReturnType<typeof store.getState>;
