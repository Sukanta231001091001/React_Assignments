import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import ordersReducer from '../features/orders/ordersSlice';
import analyticsReducer from '../features/analytics/analyticsSlice';
import { analyticsMiddleware } from './middleware/analyticsMiddleware';
import { saveToStorage } from '../utils/storage';

export function createAppStore(preloadedState) {
  const store = configureStore({
    reducer: {
      products: productsReducer,
      cart: cartReducer,
      auth: authReducer,
      orders: ordersReducer,
      analytics: analyticsReducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: true
      }).concat(analyticsMiddleware)
  });

  if (typeof window !== 'undefined') {
    store.subscribe(() => {
      const state = store.getState();

      saveToStorage('rtk_ecom_cart', {
        items: state.cart.items,
        couponCode: state.cart.couponCode,
        discountRate: state.cart.discountRate,
        taxRate: state.cart.taxRate
      });

      saveToStorage('rtk_ecom_preferences', {
        category: state.products.filters.category,
        sortBy: state.products.filters.sortBy,
        minRating: state.products.filters.minRating
      });

      saveToStorage('rtk_ecom_orders', state.orders.history);

      if (state.auth.rememberMe && state.auth.token) {
        saveToStorage('rtk_ecom_auth', {
          user: state.auth.user,
          token: state.auth.token,
          rememberMe: true
        });
      } else if (!state.auth.token) {
        saveToStorage('rtk_ecom_auth', {
          user: null,
          token: null,
          rememberMe: state.auth.rememberMe
        });
      }
    });
  }

  return store;
}

export const store = createAppStore();
