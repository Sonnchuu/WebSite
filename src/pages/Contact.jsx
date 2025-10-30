import React from 'react';
import ContactSection from '../components/ContactSection.jsx';

export default function ContactPage() {
  return (
    <>
      <main className="grow">
        <ContactSection />
      </main>
      <footer className="py-8 px-10 mt-auto bg-white">
        <div className="border-t border-gray-800 pt-6 text-sm text-gray-500 text-center">
          <span>{new Date().getFullYear()}</span> TURNOVER. All rights reserved.
        </div>
      </footer>
    </>
  );
}
