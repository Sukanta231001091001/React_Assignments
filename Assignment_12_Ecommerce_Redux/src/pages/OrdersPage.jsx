import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PackageCheck, Calendar, ShoppingBag } from 'lucide-react';
import { selectOrderHistory } from '../features/orders/ordersSlice';

export default function OrdersPage() {
  const orders = useSelector(selectOrderHistory);

  return (
    <div className="page-stack">
      <div className="section-head">
        <h1>Order History</h1>
        <p>All completed checkouts persisted centrally via Redux Toolkit.</p>
      </div>

      {orders.length === 0 ? (
        <div className="status-card">
          <ShoppingBag size={42} />
          <h3>No Orders Yet</h3>
          <p>Place an order from checkout to see confirmations and order history here.</p>
          <Link to="/" className="btn-primary-sm">
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article key={order.id} className="order-card">
              <div className="order-top">
                <div className="order-id">
                  <PackageCheck size={18} color="#10b981" />
                  <strong>{order.id}</strong>
                  <span className="status-pill">{order.status}</span>
                </div>
                <div className="order-date">
                  <Calendar size={14} />
                  <span>{new Date(order.createdAt).toLocaleString()}</span>
                </div>
              </div>

              <div className="order-items-grid">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item-mini">
                    <img src={item.image} alt={item.title} />
                    <div>
                      <p>{item.title}</p>
                      <span>
                        Qty: {item.quantity} · ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <span>
                  Ship to: {order.shipping.fullName}, {order.shipping.address},{' '}
                  {order.shipping.city}
                </span>
                <strong>Total: ${order.pricing.finalPrice.toFixed(2)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
