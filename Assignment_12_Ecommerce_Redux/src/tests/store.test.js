import { describe, it, expect } from 'vitest';
import { createAppStore } from '../store/store';
import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  applyCoupon,
  selectCartItemCount,
  selectCartPricing
} from '../features/cart/cartSlice';
import {
  fetchProducts,
  selectAllProducts,
  selectFilteredSortedProducts,
  setSearchQuery,
  setSortBy,
  setSelectedCategory
} from '../features/products/productsSlice';
import { loginUser, logout, selectIsAuthenticated } from '../features/auth/authSlice';
import { placeOrder, selectOrderHistory } from '../features/orders/ordersSlice';

describe('Assignment 12 — Redux Toolkit Store, Selectors, Middleware & Async Flows', () => {
  it('calculates cart totals with coupon discount and tax via memoized selectors', () => {
    const store = createAppStore();

    store.dispatch(
      addToCart({
        id: 101,
        title: 'Mechanical Keyboard',
        price: 100,
        image: 'img.png',
        category: 'electronics',
        quantity: 2
      })
    );
    store.dispatch(incrementQuantity(101));
    store.dispatch(decrementQuantity(101));
    store.dispatch(applyCoupon('SAVE10'));

    const state = store.getState();
    expect(selectCartItemCount(state)).toBe(2);

    const pricing = selectCartPricing(state);
    expect(pricing.subtotal).toBe(200);
    expect(pricing.discountAmount).toBe(20);
    expect(pricing.taxAmount).toBe(32.4); // 18% of 180
    expect(pricing.finalPrice).toBe(212.4);
  });

  it('fetches fallback products asynchronously, normalizes via EntityAdapter, and filters/sorts', async () => {
    const store = createAppStore();

    await store.dispatch(fetchProducts({ useFallback: true }));

    let state = store.getState();
    expect(state.products.status).toBe('succeeded');
    expect(selectAllProducts(state).length).toBeGreaterThan(0);

    store.dispatch(setSelectedCategory('electronics'));
    store.dispatch(setSortBy('price-asc'));
    store.dispatch(setSearchQuery('WD'));

    state = store.getState();
    const filtered = selectFilteredSortedProducts(state);
    expect(filtered.length).toBe(1);
    expect(filtered[0].title).toContain('WD');
  });

  it('handles simulated API rejection via extraReducers and logs actions in custom middleware', async () => {
    const store = createAppStore();

    await store.dispatch(fetchProducts({ simulateError: true }));

    const state = store.getState();
    expect(state.products.status).toBe('failed');
    expect(state.products.error).toContain('Simulated 503');
    expect(state.analytics.totalDispatched).toBeGreaterThanOrEqual(2);
    expect(state.analytics.logs.some((log) => log.status === 'rejected')).toBe(true);
  });

  it('handles async login, protected checkout workflow, order history, and logout', async () => {
    const store = createAppStore();

    expect(selectIsAuthenticated(store.getState())).toBe(false);
    await store.dispatch(loginUser({ username: 'sukanta', password: 'secret' }));
    expect(selectIsAuthenticated(store.getState())).toBe(true);

    store.dispatch(
      addToCart({
        id: 5,
        title: 'Portable SSD',
        price: 64,
        image: 'ssd.png',
        category: 'electronics'
      })
    );

    const pricing = selectCartPricing(store.getState());
    const items = store.getState().cart.items;
    const user = store.getState().auth.user;

    await store.dispatch(
      placeOrder({
        shipping: { fullName: 'Sukanta', address: 'Salt Lake', city: 'Kolkata', postalCode: '700091' },
        paymentMethod: 'card',
        items,
        pricing,
        user
      })
    );

    const afterOrder = store.getState();
    expect(selectOrderHistory(afterOrder).length).toBe(1);
    expect(afterOrder.cart.items.length).toBe(0);

    store.dispatch(logout());
    expect(selectIsAuthenticated(store.getState())).toBe(false);
  });
});
