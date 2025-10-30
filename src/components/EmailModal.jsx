import React, { useEffect, useState } from 'react';
import { addSubscriber } from '../db/subscribers.js';

export default function EmailModal() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setOpen(true);
      requestAnimationFrame(() => setShown(true));
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setShown(false);
    setTimeout(() => setOpen(false), 220);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const valid = /.+@.+\..+/.test(email);
    if (!valid) {
      setError('Please enter a valid email.');
      return;
    }
    const ok = await addSubscriber(email);
    if (ok) {
      setSuccess(true);
      setTimeout(() => close(), 900);
    } else {
      setError('Could not save your email. Please try again.');
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`}
        onClick={close}
      />
      <div
        className={`relative bg-white rounded-3xl shadow-lg max-w-md w-[90%] overflow-hidden transform transition-all duration-200 ease-out ${shown ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-95'}`}
      >
        <div className="flex flex-col">
          <div className="bg-black">
            <img
              src="/images/Turnover002.png"
              alt="Decoration"
              className="block w-full h-48 object-cover"
            />
          </div>
          <div className="p-6">
            <h3 className="font-serif font-bold text-2xl mb-2">Stay in the loop</h3>
            <p className="text-gray-600 mb-4">Subscribe to get updates and special offers.</p>
            <form onSubmit={onSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border rounded-lg px-3 py-2"
              />
              {error && <div className="text-red-600 text-sm">{error}</div>}
              {success ? (
                <div className="text-green-700 text-sm">Thanks! You're subscribed.</div>
              ) : (
                <button
                  type="submit"
                  className="bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50"
                >
                  Subscribe
                </button>
              )}
            </form>
            <button
              type="button"
              onClick={close}
              className="mt-3 underline text-sm"
            >
              No thanks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
