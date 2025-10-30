import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../products.js';

export default function CartPage() {
  const { items, setQuantity, removeItem, total } = useCart();

  return (
    <>
      <main className="grow px-10 py-12">
        <h2 className="font-serif font-bold text-3xl mb-8 text-center">Your Cart</h2>

        {items.length === 0 ? (
          <div className="text-center text-gray-600">
            Your cart is empty.{' '}
            <Link to="/catalog" className="underline">Browse products</Link>.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="lg:col-span-2 space-y-4">
              {items.map(({ id, qty, product }) => (
                <div key={id} className="bg-white rounded-2xl overflow-hidden shadow p-4 flex gap-4">
                  <div className="w-32 h-32 bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.alt || product.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-gray-400 font-serif">Image</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif font-bold text-xl">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                    <div className="flex items-center gap-3">
                      <label className="text-sm text-gray-500">Qty</label>
                      <input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) => setQuantity(id, Math.max(1, Number(e.target.value) || 1))}
                        className="w-20 border rounded-lg px-3 py-1"
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(id)}
                        className="ml-auto underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="font-bold text-lg whitespace-nowrap self-start">
                    {formatPrice(product.price * qty, product.currency)}
                  </div>
                </div>
              ))}
            </div>
            <aside className="bg-white rounded-2xl overflow-hidden shadow p-6 h-fit">
              <h4 className="font-serif font-bold text-xl mb-4">Order Summary</h4>
              <div className="flex justify-between mb-6">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold">{formatPrice(total, 'USD')}</span>
              </div>
              <Link
                to="/checkout"
                className="block text-center bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50"
              >
                Continue to Checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
      <footer className="py-8 px-10 mt-auto bg-white">
        <div className="border-t border-gray-800 pt-6 text-sm text-gray-500 text-center">
          <span>{new Date().getFullYear()}</span> TURNOVER. All rights reserved.
        </div>
      </footer>
    </>
  );
}

