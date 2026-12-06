import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loadFromStorage } from '../../utils/storage';
import { clearCart } from '../cart/cartSlice';

const savedOrders = loadFromStorage('rtk_ecom_orders', []);

export const placeOrder = createAsyncThunk(
  'orders/placeOrder',
  async ({ shipping, paymentMethod, items, pricing, user }, { dispatch, rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    if (!items || items.length === 0) {
      return rejectWithValue('Cannot checkout with an empty cart.');
    }
    if (!shipping?.fullName || !shipping?.address || !shipping?.city) {
      return rejectWithValue('Please fill in full shipping details.');
    }

    const order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      customer: user?.name || shipping.fullName,
      shipping,
      paymentMethod,
      items,
      pricing,
      status: 'Confirmed'
    };

    dispatch(clearCart());
    return order;
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    history: Array.isArray(savedOrders) ? savedOrders : [],
    lastConfirmedOrder: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearLastConfirmedOrder: (state) => {
      state.lastConfirmedOrder = null;
    },
    resetOrderStatus: (state) => {
      state.status = 'idle';
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.lastConfirmedOrder = action.payload;
        state.history.unshift(action.payload);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Checkout failed.';
      });
  }
});

export const { clearLastConfirmedOrder, resetOrderStatus } = ordersSlice.actions;

export const selectOrderHistory = (state) => state.orders.history;
export const selectLastConfirmedOrder = (state) => state.orders.lastConfirmedOrder;
export const selectOrderStatus = (state) => state.orders.status;
export const selectOrderError = (state) => state.orders.error;

export default ordersSlice.reducer;
