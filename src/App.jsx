import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import NewPage from './pages/New.jsx';
import CatalogPage from './pages/Catalog.jsx';
import SalePage from './pages/Sale.jsx';
import ContactPage from './pages/Contact.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import CartPage from './pages/Cart.jsx';
import CheckoutPage from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import { CartProvider } from './context/CartContext.jsx';
import AdminSubscribers from './pages/AdminSubscribers.jsx';
import EmailModal from './components/EmailModal.jsx';
import ContactSection from './components/ContactSection.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <main className="grow">
                <section className="block px-10 py-6">
                  <img
                    src="/images/Turnover001.png"
                    alt="Turnover Image"
                    className="w-full h-[900px] object-cover rounded-3xl shadow-lg"
                  />
                </section>
                <section className="px-10 py-12">
                  <p className="max-w-3xl mx-auto text-center text-gray-700 mb-8">
                    Crafting quality essentials with a focus on comfort and longevity.
                    Discover pieces designed to move with you, season after season.
                  </p>
                  <h2 className="font-serif font-bold text-3xl mb-8 text-center">
                    Featured Products
                  </h2>
                  <ProductGrid />
                </section>
                <ContactSection />
              </main>
              <footer className="py-8 px-10 mt-auto bg-white">
                <div className="border-t border-gray-800 pt-6 text-sm text-gray-500 text-center">
                  <span>{new Date().getFullYear()}</span> TURNOVER. All rights reserved.
                </div>
              </footer>
              <EmailModal />
            </>
          }
        />
          <Route path="/new" element={<NewPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/sale" element={<SalePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/admin/subscribers" element={<AdminSubscribers />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
