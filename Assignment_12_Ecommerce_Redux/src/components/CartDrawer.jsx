import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { X, Plus, Minus, Trash2, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import {
  selectCartItems,
  selectCartPricing,
  selectCartCoupon,
  selectTaxRate,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  setTaxRate,
  clearCart
} from '../features/cart/cartSlice';

export default function CartDrawer({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const pricing = useSelector(selectCartPricing);
  const coupon = useSelector(selectCartCoupon);
  const taxRate = useSelector(selectTaxRate);
  const [couponInput, setCouponInput] = useState('');

  if (!isOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    dispatch(applyCoupon(couponInput));
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-group">
            <ShoppingBag size={20} />
            <h2>Your Shopping Cart</h2>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-state-box">
              <ShoppingBag size={40} />
              <p>Your cart is empty.</p>
              <span>Add products from the catalog — your cart persists automatically across refreshes.</span>
            </div>
          ) : (
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img src={item.image} alt={item.title} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <span className="cart-item-price">${item.price.toFixed(2)} each</span>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => dispatch(decrementQuantity(item.id))}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => dispatch(incrementQuantity(item.id))}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        type="button"
                        className="btn-remove-item"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <form onSubmit={handleApplyCoupon} className="coupon-form">
              <div className="coupon-input-wrap">
                <Tag size={14} />
                <input
                  type="text"
                  placeholder="Promo code (SAVE10, WELCOME15, REDUX20)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-secondary-sm">
                Apply
              </button>
            </form>

            {coupon.error && <p className="error-text-sm">{coupon.error}</p>}
            {coupon.code && (
              <div className="applied-coupon">
                <span>
                  Applied: <strong>{coupon.code}</strong> ({Math.round(coupon.discountRate * 100)}% off)
                </span>
                <button type="button" onClick={() => dispatch(removeCoupon())}>
                  Remove
                </button>
              </div>
            )}

            <div className="tax-row">
              <label htmlFor="tax-select">Tax Rate (Persisted):</label>
              <select
                id="tax-select"
                value={taxRate}
                onChange={(e) => dispatch(setTaxRate(Number(e.target.value)))}
              >
                <option value={0.05}>5% Standard</option>
                <option value={0.12}>12% Reduced</option>
                <option value={0.18}>18% GST</option>
              </select>
            </div>

            <div className="pricing-breakdown">
              <div>
                <span>Subtotal</span>
                <span>${pricing.subtotal.toFixed(2)}</span>
              </div>
              <div>
                <span>Discount</span>
                <span className="discount-val">-${pricing.discountAmount.toFixed(2)}</span>
              </div>
              <div>
                <span>Tax ({Math.round(taxRate * 100)}%)</span>
                <span>${pricing.taxAmount.toFixed(2)}</span>
              </div>
              <div className="grand-total-row">
                <span>Final Price</span>
                <span>${pricing.finalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="drawer-cta-row">
              <button type="button" className="btn-outline-danger" onClick={() => dispatch(clearCart())}>
                Clear
              </button>
              <button type="button" className="btn-primary-full" onClick={handleCheckout}>
                Proceed to Checkout <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
