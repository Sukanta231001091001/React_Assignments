# Assignment 12: E-Commerce Application (Redux Toolkit)

**Live Deployment:** https://assignment-12-ecommerce-redux.vercel.app

A full-featured E-Commerce application built with **React 18**, **Vite**, **React Router v6**, and **Redux Toolkit**.

## Redux Toolkit Concepts Implemented
- `configureStore()` centralized store configuration with serializability checks
- `createSlice()` for `products`, `cart`, `auth`, `orders`, and `analytics`
- `createAsyncThunk()` + `extraReducers` for fetching Fake Store API products, simulated login, and async checkout submission
- `createEntityAdapter()` for normalized product entity storage & O(1) lookups
- Memoized `createSelector()` selectors for filtered/sorted catalog and cart pricing (subtotal, promo discounts, tax, final total)
- Custom Redux middleware (`analyticsMiddleware`) with an in-app Middleware Inspector drawer
- `localStorage` persistence for cart, user preferences, auth session, and order history
- Automated Vitest test suite covering reducers, selectors, middleware, and async thunks

## Commands
```bash
npm install
npm test
npm run build
```
