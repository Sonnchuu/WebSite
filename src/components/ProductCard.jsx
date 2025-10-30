import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../products.js';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="bg-gray-200 h-64 flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.alt || product.name || 'Product image'}
            className="w-full h-64 object-cover"
          />
        ) : (
          <span className="text-gray-400 font-serif">Product Image</span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-serif font-bold text-xl mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="font-bold text-lg">
            {formatPrice(product.price, product.currency)}
          </span>
          <Link
            to={`/product/${product.id}`}
            className="bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50"
            role="button"
            aria-label={`View ${product.name}`}
          >
            Add to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
