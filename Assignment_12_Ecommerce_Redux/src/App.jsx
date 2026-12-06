import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, selectProductsStatus } from './features/products/productsSlice';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import AnalyticsDrawer from './components/AnalyticsDrawer';
import ProtectedRoute from './components/ProtectedRoute';
import CatalogPage from './pages/CatalogPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';

export default function App() {
  const dispatch = useDispatch();
  const status = useSelector(selectProductsStatus);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLogsOpen, setIsLogsOpen] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar
          onToggleCart={() => setIsCartOpen(true)}
          onToggleLogs={() => setIsLogsOpen(true)}
        />

        <main className="main-container">
          <Routes>
            <Route path="/" element={<CatalogPage onOpenCart={() => setIsCartOpen(true)} />} />
            <Route
              path="/product/:id"
              element={<ProductDetailsPage onOpenCart={() => setIsCartOpen(true)} />}
            />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <OrdersPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <AnalyticsDrawer isOpen={isLogsOpen} onClose={() => setIsLogsOpen(false)} />

        <footer className="footer">
          <p>
            © {new Date().getFullYear()} NovaCart · Assignment 12 E-Commerce powered by Redux
            Toolkit
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
