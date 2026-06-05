import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';

// Layouts
import CustomerLayout from '@/layouts/CustomerLayout';
import AdminLayout from '@/layouts/AdminLayout';

// Pages
import HomePage from '@/pages/HomePage';
import ContactPage from '@/pages/ContactPage';
import ProductsPage from '@/pages/ProductsPage';
import CaseStudiesPage from '@/pages/CaseStudiesPage';
import CaseStudyDetailPage from '@/pages/CaseStudyDetailPage';
import BlogPage from '@/pages/BlogPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import QuoteRequestPage from '@/pages/QuoteRequestPage';
import AdminDashboardPage from '@/pages/AdminDashboardPage';
import ProposalAcceptancePage from './pages/ProposalAcceptancePage';

export default function App() {
  return (
    <Router>
      <CartProvider>
        <Routes>
          
          {/* WORLD 1: THE CUSTOMER STOREFRONT */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/quote/:id" element={<QuoteRequestPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/case-study/:id" element={<CaseStudyDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/proposal/:id" element={<ProposalAcceptancePage />} />
          </Route>

          {/* WORLD 2: THE BUSINESS ADMIN PORTAL */}
          <Route element={<AdminLayout />}>
            <Route path="/portal" element={<AdminDashboardPage />} />
          </Route>

        </Routes>
      </CartProvider>
    </Router>
  );
}