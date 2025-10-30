import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products, formatPrice } from '../products.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="px-10 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif font-bold text-3xl mb-6">Product not found</h2>
          <Link to="/catalog" className="underline">Back to catalog</Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="grow">
        <section className="block px-10 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-200 rounded-3xl overflow-hidden shadow-lg">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.alt || product.name}
                  className="w-full h-[600px] object-cover"
                />
              ) : (
                <div className="h-[600px] flex items-center justify-center">
                  <span className="text-gray-400 font-serif">Product Image</span>
                </div>
              )}
            </div>

            <div className="p-2">
              <h1 className="font-serif font-bold text-4xl mb-4">{product.name}</h1>
              <p className="text-gray-600 mb-6">{product.description}</p>
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-2xl">
                  {formatPrice(product.price, product.currency)}
                </span>
                <div className="flex items-center gap-3">
                  <label className="text-sm text-gray-500">Qty</label>
                  <input
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 border rounded-lg px-3 py-1"
                  />
                  <button
                    className="bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50"
                    type="button"
                    onClick={() => {
                      addItem(product, qty);
                      navigate('/cart');
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
              <Link to="/catalog" className="underline">Back to catalog</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-8 px-10 mt-auto bg-white">
        <div className="border-t border-gray-800 pt-6 text-sm text-gray-500 text-center">
          <span>{new Date().getFullYear()}</span> TURNOVER. All rights reserved.
        </div>
      </footer>
    </>
  );
}
