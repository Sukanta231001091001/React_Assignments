import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  Star,
  ShoppingCart,
  AlertTriangle,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Database,
  WifiOff
} from 'lucide-react';
import {
  fetchProducts,
  selectCategories,
  selectFilteredSortedProducts,
  selectProductsStatus,
  selectProductsError,
  selectProductsFilters,
  selectProductsSource,
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setMaxPrice,
  setMinRating,
  resetFilters,
  loadFallbackCatalog
} from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

export default function CatalogPage({ onOpenCart }) {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredSortedProducts);
  const categories = useSelector(selectCategories);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const filters = useSelector(selectProductsFilters);
  const dataSource = useSelector(selectProductsSource);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    if (onOpenCart) onOpenCart();
  };

  return (
    <div className="page-stack">
      <section className="hero-banner">
        <div>
          <span className="eyebrow">Assignment 12 · Redux Toolkit Storefront</span>
          <h1>Curated Tech & Lifestyle Store</h1>
          <p>
            Powered by <code>configureStore</code>, <code>createEntityAdapter</code>,{' '}
            <code>createAsyncThunk</code> (Fake Store API), memoized selectors, custom middleware,
            and persistent cart state.
          </p>
        </div>
        <div className="api-controls">
          <span className="source-pill">
            <Database size={14} /> {dataSource}
          </span>
          <div className="api-btn-row">
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => dispatch(fetchProducts())}
            >
              <RefreshCw size={14} /> Fetch Live API
            </button>
            <button
              type="button"
              className="btn-outline-danger-sm"
              onClick={() => dispatch(fetchProducts({ simulateError: true }))}
            >
              <WifiOff size={14} /> Simulate API Error
            </button>
          </div>
        </div>
      </section>

      <section className="filter-bar">
        <div className="search-field">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search products by title, category, or description..."
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>

        <div className="filter-controls">
          <label className="select-wrap">
            <span>Category</span>
            <select
              value={filters.category}
              onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </label>

          <label className="select-wrap">
            <span>Sort</span>
            <select value={filters.sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="title-asc">Name: A to Z</option>
            </select>
          </label>

          <label className="select-wrap">
            <span>Min Rating</span>
            <select
              value={filters.minRating}
              onChange={(e) => dispatch(setMinRating(e.target.value))}
            >
              <option value={0}>Any Rating</option>
              <option value={3}>3.0+ Stars</option>
              <option value={4}>4.0+ Stars</option>
              <option value={4.5}>4.5+ Stars</option>
            </select>
          </label>

          <label className="range-wrap">
            <span>
              <SlidersHorizontal size={13} /> Max ${filters.maxPrice}
            </span>
            <input
              type="range"
              min="20"
              max="1500"
              step="10"
              value={filters.maxPrice}
              onChange={(e) => dispatch(setMaxPrice(e.target.value))}
            />
          </label>

          <button type="button" className="btn-ghost" onClick={() => dispatch(resetFilters())}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </section>

      {status === 'loading' && (
        <div className="status-card">
          <div className="spinner" />
          <h3>Loading Products from Fake Store API...</h3>
          <p>Dispatching async thunk and normalizing entities with createEntityAdapter.</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="status-card error-card">
          <AlertTriangle size={36} />
          <h3>API Request Failed</h3>
          <p>{error}</p>
          <div className="api-btn-row">
            <button type="button" className="btn-primary-sm" onClick={() => dispatch(fetchProducts())}>
              <RefreshCw size={14} /> Retry Fake Store API
            </button>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => dispatch(loadFallbackCatalog())}
            >
              Load Offline Fallback Catalog
            </button>
          </div>
        </div>
      )}

      {status === 'succeeded' && products.length === 0 && (
        <div className="status-card">
          <h3>No Matching Products</h3>
          <p>No items matched your search or filter criteria.</p>
          <button type="button" className="btn-primary-sm" onClick={() => dispatch(resetFilters())}>
            Clear All Filters
          </button>
        </div>
      )}

      {status === 'succeeded' && products.length > 0 && (
        <>
          <div className="results-meta">
            Showing <strong>{products.length}</strong> product{products.length === 1 ? '' : 's'}
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card">
                <Link to={`/product/${product.id}`} className="product-thumb">
                  <img src={product.image} alt={product.title} loading="lazy" />
                  <span className="category-chip">{product.category}</span>
                </Link>
                <div className="product-body">
                  <Link to={`/product/${product.id}`} className="product-title">
                    {product.title}
                  </Link>
                  <div className="product-rating">
                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                    <span>{product.rating?.rate ?? '4.0'}</span>
                    <span className="muted">({product.rating?.count ?? 0} reviews)</span>
                  </div>
                  <div className="product-footer">
                    <span className="price-tag">${Number(product.price).toFixed(2)}</span>
                    <button
                      type="button"
                      className="btn-primary-sm"
                      onClick={() => handleAdd(product)}
                    >
                      <ShoppingCart size={14} /> Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
