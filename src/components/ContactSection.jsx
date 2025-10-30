import React from 'react';

export default function ContactSection() {
  return (
    <section className="px-10 py-12">
      <h2 className="font-serif font-bold text-3xl mb-8 text-center">Contact Us</h2>
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6">
        <p className="text-gray-600 mb-4">We’d love to hear from you.</p>
        <form className="space-y-4">
          <input className="w-full border rounded-lg px-3 py-2" placeholder="Name" />
          <input className="w-full border rounded-lg px-3 py-2" placeholder="Email" />
          <textarea className="w-full border rounded-lg px-3 py-2" placeholder="Message" rows="4" />
          <button type="button" className="bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50">Send</button>
        </form>
      </div>
    </section>
  );
}

