import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, ShoppingCart, Package, LogIn, LogOut, Activity, User } from 'lucide-react';
import { selectCartItemCount } from '../features/cart/cartSlice';
import { selectCurrentUser, selectIsAuthenticated, logout } from '../features/auth/authSlice';

export default function Navbar({ onToggleCart, onToggleLogs }) {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartItemCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const logCount = useSelector((state) => state.analytics.totalDispatched);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <ShoppingBag size={20} />
          </div>
          <div>
            <span className="brand-title">NovaCart</span>
            <span className="brand-badge">RTK</span>
          </div>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Catalog
          </NavLink>
          <NavLink to="/checkout" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Checkout
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <Package size={15} /> Orders
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-ghost"
            onClick={onToggleLogs}
            title="Inspect Redux Middleware Action Log"
          >
            <Activity size={16} />
            <span className="hide-sm">Middleware ({logCount})</span>
          </button>

          <button type="button" className="btn-cart" onClick={onToggleCart}>
            <ShoppingCart size={16} />
            <span>Cart</span>
            <span className="cart-pill">{cartCount}</span>
          </button>

          {isAuthenticated ? (
            <div className="user-chip">
              <User size={14} />
              <span className="hide-sm">{user?.name}</span>
              <button
                type="button"
                className="btn-icon-danger"
                onClick={() => dispatch(logout())}
                title="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary-sm">
              <LogIn size={15} /> Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
