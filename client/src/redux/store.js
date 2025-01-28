import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./productSlice";
import commandeSlice from "./commandeSlice";

export const store = configureStore({
  reducer: {
    product: productSlice,
    commande: commandeSlice,
  },
});
