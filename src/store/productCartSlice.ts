import { createSlice } from "@reduxjs/toolkit";
import type { productCartType } from "../types/productType";
import { toast } from "sonner";

type cartType = {
  products: productCartType[];
};

const initialState: cartType = {
  products: [],
};
const productCartSlice = createSlice({
  name: "products",
  initialState: initialState,
  reducers: {
    addToCart: (state, action) => {
      const exist = state.products.find((i) => i.id == action.payload.id);

      if (exist) {
        if (exist.quantity == 9) {
          toast.error("You can't add ! maximum 9");
          return;
        }
        if (action.payload.quantity == 0) {
          toast.error("Add something!");
        }
        exist.quantity += action.payload.quantity;
      } else {
        state.products.push(action.payload);
      }
    },

    incrementQty: (state, action) => {
      const productId = action.payload;
      const item = state.products.find((item) => item.id == productId);

      if (item) {
        if (item.quantity < 9) {
          item.quantity += 1;
        }
      }
    },
    decrementQty: (state, action) => {
      const productId = action.payload;
      const index = state.products.findIndex((item) => item.id == productId);

      if (index != -1) {
        if (state.products[index].quantity > 1) {
          state.products[index].quantity -= 1;
        } else {
          state.products.splice(index, 1);
        }
      }
    },
    removeFromCart: (state, action) => {
      state.products = state.products.filter((i) => i.id != action.payload);
    },
    clearCart: (state, action) => {
      state.products = [];
    },
  },
});

export default productCartSlice.reducer;

export const { addToCart } = productCartSlice.actions;
