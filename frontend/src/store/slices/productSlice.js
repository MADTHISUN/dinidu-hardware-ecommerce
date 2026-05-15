import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  product: null,
  loading: false,
  error: null,
  page: 1,
  pages: 1,
  total: 0,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    productListStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    productListSuccess: (state, action) => {
      state.loading = false;
      state.products = action.payload.products;
      state.page = action.payload.page;
      state.pages = action.payload.pages;
      state.total = action.payload.total;
      state.error = null;
    },
    productListFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    productDetailsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    productDetailsSuccess: (state, action) => {
      state.loading = false;
      state.product = action.payload;
      state.error = null;
    },
    productDetailsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  productListStart,
  productListSuccess,
  productListFail,
  productDetailsStart,
  productDetailsSuccess,
  productDetailsFail,
} = productSlice.actions;

export default productSlice.reducer;
