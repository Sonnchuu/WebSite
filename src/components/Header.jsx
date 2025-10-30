import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Header() {
  const { totalItems } = useCart();
  return (
    <header className="flex flex-row justify-between items-center px-10 h-24 rounded-b-3xl shadow-sm">
      <Link to="/new" className="font-serif font-bold">NEW</Link>
      <Link to="/catalog" className="font-serif font-bold">CATALOG</Link>
      <Link to="/" aria-label="Home" className="font-serif font-bold text-4xl">TURNOVER</Link>
      <Link to="/sale" className="font-serif font-bold">SALE</Link>
      <Link to="/cart" className="font-serif font-bold" aria-label="Cart">
        CART{totalItems > 0 ? ` (${totalItems})` : ''}
      </Link>
    </header>
  );
}
