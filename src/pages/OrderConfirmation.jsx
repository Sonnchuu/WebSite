import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { formatPrice } from '../products.js';

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <main className="px-10 py-12 text-center">
        <h2 className="font-serif font-bold text-3xl mb-6">No order to display</h2>
        <Link to="/catalog" className="underline">Back to catalog</Link>
      </main>
    );
  }

  return (
    <>
      <main className="grow px-10 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif font-bold text-3xl mb-4">Thank you for your order!</h2>
          <p className="text-gray-600 mb-6">Order reference: <span className="font-bold">{order.id}</span></p>
          <div className="bg-white rounded-2xl overflow-hidden shadow p-6 text-left">
            <h3 className="font-serif font-bold text-xl mb-4">Summary</h3>
            <ul className="space-y-2 mb-4">
              {order.items.map(({ id, qty, product }) => (
                <li key={id} className="flex justify-between">
                  <span>{product.name} × {qty}</span>
                  <span className="font-bold">{formatPrice(product.price * qty, product.currency)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t pt-4">
              <span>Total</span>
              <span className="font-bold">{formatPrice(order.total, 'USD')}</span>
            </div>
          </div>
          <div className="mt-6">
            <Link to="/catalog" className="underline">Continue shopping</Link>
          </div>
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

