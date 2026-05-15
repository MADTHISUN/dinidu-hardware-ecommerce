import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  order: null,
  orders: [],
  loading: false,
  error: null,
  success: false,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    orderCreateStart: (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    },
    orderCreateSuccess: (state, action) => {
      state.loading = false;
      state.order = action.payload;
      state.success = true;
      state.error = null;
    },
    orderCreateFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.success = false;
    },
    orderDetailsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    orderDetailsSuccess: (state, action) => {
      state.loading = false;
      state.order = action.payload;
      state.error = null;
    },
    orderDetailsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    orderListStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    orderListSuccess: (state, action) => {
      state.loading = false;
      state.orders = action.payload;
      state.error = null;
    },
    orderListFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    orderReset: (state) => {
      state.order = null;
      state.success = false;
      state.error = null;
    },
  },
});

export const {
  orderCreateStart,
  orderCreateSuccess,
  orderCreateFail,
  orderDetailsStart,
  orderDetailsSuccess,
  orderDetailsFail,
  orderListStart,
  orderListSuccess,
  orderListFail,
  orderReset,
} = orderSlice.actions;

export default orderSlice.reducer;
