import React from 'react';
import ProductGrid from '../components/ProductGrid.jsx';

export default function CatalogPage() {
  return (
    <>
      <main className="grow">
        <section className="px-10 py-12">
          <h2 className="font-serif font-bold text-3xl mb-8 text-center">Catalog</h2>
          <ProductGrid />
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

