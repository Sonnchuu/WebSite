import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../products.js';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    card: '',
    expiry: '',
    cvc: '',
  });
  const [error, setError] = useState('');

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.city || !form.zip) {
      setError('Please fill out all required fields.');
      return;
    }
    const orderId = 'ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const order = {
      id: orderId,
      total,
      items,
      customer: { ...form },
      createdAt: new Date().toISOString(),
    };
    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  return (
    <>
      <main className="grow px-10 py-12">
        <h2 className="font-serif font-bold text-3xl mb-8 text-center">Checkout</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <form onSubmit={onSubmit} className="lg:col-span-2 space-y-4">
            {error && <div className="text-red-600">{error}</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="name" value={form.name} onChange={onChange} placeholder="Full Name" className="w-full border rounded-lg px-3 py-2" />
              <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="w-full border rounded-lg px-3 py-2" />
            </div>
            <input name="address" value={form.address} onChange={onChange} placeholder="Address" className="w-full border rounded-lg px-3 py-2" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input name="city" value={form.city} onChange={onChange} placeholder="City" className="w-full border rounded-lg px-3 py-2" />
              <input name="zip" value={form.zip} onChange={onChange} placeholder="ZIP" className="w-full border rounded-lg px-3 py-2" />
            </div>

            <h3 className="font-serif font-bold text-xl mt-6">Payment</h3>
            <input name="card" value={form.card} onChange={onChange} placeholder="Card Number" className="w-full border rounded-lg px-3 py-2" />
            <div className="grid grid-cols-2 gap-4">
              <input name="expiry" value={form.expiry} onChange={onChange} placeholder="MM/YY" className="w-full border rounded-lg px-3 py-2" />
              <input name="cvc" value={form.cvc} onChange={onChange} placeholder="CVC" className="w-full border rounded-lg px-3 py-2" />
            </div>

            <button type="submit" className="bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50">
              Place Order
            </button>
          </form>

          <aside className="bg-white rounded-2xl overflow-hidden shadow p-6 h-fit">
            <h4 className="font-serif font-bold text-xl mb-4">Order Summary</h4>
            <ul className="space-y-2 mb-4">
              {items.map(({ id, qty, product }) => (
                <li key={id} className="flex justify-between">
                  <span className="text-gray-600">{product.name} × {qty}</span>
                  <span className="font-bold">{formatPrice(product.price * qty, product.currency)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between">
              <span className="text-gray-600">Total</span>
              <span className="font-bold">{formatPrice(total, 'USD')}</span>
            </div>
          </aside>
        </div>
      </main>
      <footer className="py-8 px-10 mt-auto bg-white">
        <div className="border-t border-gray-800 pt-6 text-sm text-gray-500 text-center">
          <span>{new Date().getFullYear()}</span> TURNOVER. All rights reserved.
        </div>
      </footer>
    </>
  );
}

