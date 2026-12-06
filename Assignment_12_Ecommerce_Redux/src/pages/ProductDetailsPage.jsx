import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck } from 'lucide-react';
import { selectProductById, selectProductsStatus } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductDetailsPage({ onOpenCart }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) => selectProductById(state, Number(id)));
  const status = useSelector(selectProductsStatus);
  const [qty, setQty] = useState(1);

  if (status === 'loading') {
    return (
      <div className="status-card">
        <div className="spinner" />
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="status-card">
        <h3>Product Not Found</h3>
        <p>The requested product could not be located in the normalized entity store.</p>
        <Link to="/" className="btn-primary-sm">
          <ArrowLeft size={15} /> Back to Catalog
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: qty }));
    if (onOpenCart) onOpenCart();
  };

  return (
    <div className="page-stack">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to Product Catalog
      </Link>

      <div className="details-card">
        <div className="details-img-box">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <span className="category-chip inline">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="product-rating">
            <Star size={16} fill="#f59e0b" color="#f59e0b" />
            <strong>{product.rating?.rate ?? '4.2'}</strong>
            <span className="muted">({product.rating?.count ?? 0} verified ratings)</span>
          </div>

          <div className="details-price">${Number(product.price).toFixed(2)}</div>
          <p className="details-desc">{product.description}</p>

          <div className="details-actions">
            <label className="qty-select-box">
              <span>Qty</span>
              <input
                type="number"
                min="1"
                max="20"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              />
            </label>
            <button type="button" className="btn-primary-full" onClick={handleAddToCart}>
              <ShoppingCart size={17} /> Add {qty} to Cart
            </button>
          </div>

          <div className="perks-list">
            <div>
              <Truck size={16} /> Free express shipping on orders over $75
            </div>
            <div>
              <ShieldCheck size={16} /> 30-day return guarantee & secure checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
