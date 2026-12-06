import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector
} from '@reduxjs/toolkit';
import { fallbackProducts } from '../../data/fallbackProducts';
import { loadFromStorage } from '../../utils/storage';

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id
});

const savedPreferences = loadFromStorage('rtk_ecom_preferences', {
  category: 'all',
  sortBy: 'featured',
  minRating: 0
});

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (options = {}, { rejectWithValue }) => {
    const { simulateError = false, useFallback = false } = options;
    try {
      if (simulateError) {
        await new Promise((resolve) => setTimeout(resolve, 450));
        throw new Error('Simulated 503 Service Unavailable from Fake Store API.');
      }
      if (useFallback) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        return { products: fallbackProducts, source: 'Offline Demo Catalog' };
      }

      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error(`Fake Store API returned HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('Fake Store API returned an empty product list.');
      }
      return { products: data, source: 'Fake Store API (Live)' };
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch products.');
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  dataSource: 'Fake Store API (Live)',
  filters: {
    searchQuery: '',
    category: savedPreferences.category || 'all',
    sortBy: savedPreferences.sortBy || 'featured',
    maxPrice: 1500,
    minRating: savedPreferences.minRating || 0
  }
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.filters.category = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    setMaxPrice: (state, action) => {
      state.filters.maxPrice = Number(action.payload);
    },
    setMinRating: (state, action) => {
      state.filters.minRating = Number(action.payload);
    },
    resetFilters: (state) => {
      state.filters = {
        searchQuery: '',
        category: 'all',
        sortBy: 'featured',
        maxPrice: 1500,
        minRating: 0
      };
    },
    loadFallbackCatalog: (state) => {
      productsAdapter.setAll(state, fallbackProducts);
      state.status = 'succeeded';
      state.error = null;
      state.dataSource = 'Offline Demo Catalog';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.dataSource = action.payload.source;
        productsAdapter.setAll(state, action.payload.products);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error?.message || 'Unknown API error';
      });
  }
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setMaxPrice,
  setMinRating,
  resetFilters,
  loadFallbackCatalog
} = productsSlice.actions;

// EntityAdapter selectors
export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds
} = productsAdapter.getSelectors((state) => state.products);

export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectProductsFilters = (state) => state.products.filters;
export const selectProductsSource = (state) => state.products.dataSource;

export const selectCategories = createSelector([selectAllProducts], (products) => {
  const unique = Array.from(new Set(products.map((p) => p.category)));
  return ['all', ...unique];
});

export const selectFilteredSortedProducts = createSelector(
  [selectAllProducts, selectProductsFilters],
  (products, filters) => {
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesQuery =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        filters.category === 'all' || product.category === filters.category;

      const matchesPrice = product.price <= filters.maxPrice;
      const matchesRating = (product.rating?.rate ?? 0) >= filters.minRating;

      return matchesQuery && matchesCategory && matchesPrice && matchesRating;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0));
        break;
      case 'title-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }
    return sorted;
  }
);

export default productsSlice.reducer;
