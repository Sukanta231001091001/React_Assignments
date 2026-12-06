import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2, CreditCard, MapPin, ShoppingBag } from 'lucide-react';
import {
  selectCartItems,
  selectCartPricing,
  selectCartCoupon,
  selectTaxRate
} from '../features/cart/cartSlice';
import { selectCurrentUser } from '../features/auth/authSlice';
import {
  placeOrder,
  selectOrderStatus,
  selectOrderError,
  selectLastConfirmedOrder,
  resetOrderStatus
} from '../features/orders/ordersSlice';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const pricing = useSelector(selectCartPricing);
  const coupon = useSelector(selectCartCoupon);
  const taxRate = useSelector(selectTaxRate);
  const user = useSelector(selectCurrentUser);
  const orderStatus = useSelector(selectOrderStatus);
  const orderError = useSelector(selectOrderError);
  const lastConfirmed = useSelector(selectLastConfirmedOrder);

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    address: '221B Tech Park Avenue',
    city: 'Kolkata',
    postalCode: '700091'
  });
  const [paymentMethod, setPaymentMethod] = useState('card');

  useEffect(() => {
    return () => {
      dispatch(resetOrderStatus());
    };
  }, [dispatch]);

  if (orderStatus === 'succeeded' && lastConfirmed) {
    return (
      <div className="confirmation-card">
        <CheckCircle2 size={54} color="#10b981" />
        <span className="eyebrow">Order Confirmed</span>
        <h1>Thank you, {lastConfirmed.customer}!</h1>
        <p>
          Order <strong>{lastConfirmed.id}</strong> has been placed and recorded in your Redux
          order history.
        </p>

        <div className="receipt-box">
          <div>
            <span>Shipping To</span>
            <strong>
              {lastConfirmed.shipping.fullName}, {lastConfirmed.shipping.city}
            </strong>
          </div>
          <div>
            <span>Payment Method</span>
            <strong>{lastConfirmed.paymentMethod.toUpperCase()}</strong>
          </div>
          <div>
            <span>Items Ordered</span>
            <strong>{lastConfirmed.items.reduce((s, i) => s + i.quantity, 0)}</strong>
          </div>
          <div>
            <span>Total Paid</span>
            <strong>${lastConfirmed.pricing.finalPrice.toFixed(2)}</strong>
          </div>
        </div>

        <div className="api-btn-row">
          <Link to="/orders" className="btn-primary-sm">
            View Order History
          </Link>
          <Link to="/" className="btn-secondary-sm">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="status-card">
        <ShoppingBag size={40} />
        <h3>Your Cart Is Empty</h3>
        <p>Add items to your cart before starting checkout.</p>
        <button type="button" className="btn-primary-sm" onClick={() => navigate('/')}>
          Browse Products
        </button>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    dispatch(
      placeOrder({
        shipping,
        paymentMethod,
        items,
        pricing,
        user
      })
    );
  };

  return (
    <div className="page-stack">
      <div className="section-head">
        <h1>Protected Checkout</h1>
        <p>Complete your shipping and payment details to dispatch the async checkout workflow.</p>
      </div>

      <div className="checkout-grid">
        <form onSubmit={handlePlaceOrder} className="checkout-form-card">
          <h2>
            <MapPin size={18} /> Shipping Information
          </h2>
          <div className="form-grid-2">
            <label className="field span-2">
              <span>Full Name</span>
              <input
                type="text"
                value={shipping.fullName}
                onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                required
              />
            </label>
            <label className="field span-2">
              <span>Street Address</span>
              <input
                type="text"
                value={shipping.address}
                onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                required
              />
            </label>
            <label className="field">
              <span>City</span>
              <input
                type="text"
                value={shipping.city}
                onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                required
              />
            </label>
            <label className="field">
              <span>Postal Code</span>
              <input
                type="text"
                value={shipping.postalCode}
                onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                required
              />
            </label>
          </div>

          <h2 style={{ marginTop: '1.5rem' }}>
            <CreditCard size={18} /> Payment Method
          </h2>
          <div className="payment-options">
            {['card', 'upi', 'cod'].map((method) => (
              <label
                key={method}
                className={`payment-pill ${paymentMethod === method ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />
                <span>
                  {method === 'card'
                    ? 'Credit / Debit Card'
                    : method === 'upi'
                    ? 'UPI Instant Pay'
                    : 'Cash on Delivery'}
                </span>
              </label>
            ))}
          </div>

          {orderError && <div className="error-banner">{orderError}</div>}

          <button
            type="submit"
            className="btn-primary-full"
            style={{ marginTop: '1.25rem' }}
            disabled={orderStatus === 'loading'}
          >
            {orderStatus === 'loading'
              ? 'Processing Order via Async Thunk...'
              : `Confirm Order · $${pricing.finalPrice.toFixed(2)}`}
          </button>
        </form>

        <aside className="summary-card">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {items.map((item) => (
              <div key={item.id} className="summary-item">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div className="pricing-breakdown">
            <div>
              <span>Subtotal</span>
              <span>${pricing.subtotal.toFixed(2)}</span>
            </div>
            <div>
              <span>Discount {coupon.code ? `(${coupon.code})` : ''}</span>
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
        </aside>
      </div>
    </div>
  );
}
