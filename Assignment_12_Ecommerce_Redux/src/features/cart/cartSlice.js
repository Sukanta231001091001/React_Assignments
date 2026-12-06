import { createSlice, createSelector } from '@reduxjs/toolkit';
import { loadFromStorage } from '../../utils/storage';

export const COUPONS = {
  SAVE10: { code: 'SAVE10', rate: 0.1, label: '10% Off Order' },
  REDUX20: { code: 'REDUX20', rate: 0.2, label: '20% Off Redux Special' },
  WELCOME15: { code: 'WELCOME15', rate: 0.15, label: '15% Welcome Offer' }
};

const persistedCart = loadFromStorage('rtk_ecom_cart', {
  items: [],
  couponCode: null,
  discountRate: 0,
  taxRate: 0.18
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: persistedCart.items || [],
    couponCode: persistedCart.couponCode || null,
    discountRate: persistedCart.discountRate || 0,
    taxRate: typeof persistedCart.taxRate === 'number' ? persistedCart.taxRate : 0.18,
    couponError: null
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const qtyToAdd = product.quantity && product.quantity > 0 ? product.quantity : 1;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += qtyToAdd;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: Number(product.price),
          image: product.image,
          category: product.category,
          quantity: qtyToAdd
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
        return;
      }
      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        existing.quantity = quantity;
      }
    },
    incrementQuantity: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        existing.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (!existing) return;
      if (existing.quantity <= 1) {
        state.items = state.items.filter((item) => item.id !== action.payload);
      } else {
        existing.quantity -= 1;
      }
    },
    applyCoupon: (state, action) => {
      const normalized = String(action.payload || '').trim().toUpperCase();
      const match = COUPONS[normalized];
      if (match) {
        state.couponCode = match.code;
        state.discountRate = match.rate;
        state.couponError = null;
      } else {
        state.couponError = 'Invalid code. Try SAVE10, WELCOME15, or REDUX20.';
      }
    },
    removeCoupon: (state) => {
      state.couponCode = null;
      state.discountRate = 0;
      state.couponError = null;
    },
    setTaxRate: (state, action) => {
      state.taxRate = Number(action.payload);
    },
    clearCart: (state) => {
      state.items = [];
      state.couponCode = null;
      state.discountRate = 0;
      state.couponError = null;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
  applyCoupon,
  removeCoupon,
  setTaxRate,
  clearCart
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCoupon = (state) => ({
  code: state.cart.couponCode,
  discountRate: state.cart.discountRate,
  error: state.cart.couponError
});
export const selectTaxRate = (state) => state.cart.taxRate;

export const selectCartItemCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartPricing = createSelector(
  [selectCartItems, (state) => state.cart.discountRate, selectTaxRate],
  (items, discountRate, taxRate) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountAmount = subtotal * discountRate;
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const taxAmount = discountedSubtotal * taxRate;
    const finalPrice = discountedSubtotal + taxAmount;

    return {
      subtotal: Number(subtotal.toFixed(2)),
      discountAmount: Number(discountAmount.toFixed(2)),
      discountedSubtotal: Number(discountedSubtotal.toFixed(2)),
      taxAmount: Number(taxAmount.toFixed(2)),
      finalPrice: Number(finalPrice.toFixed(2))
    };
  }
);

export default cartSlice.reducer;
