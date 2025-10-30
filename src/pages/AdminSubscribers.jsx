import React, { useEffect, useState } from 'react';

export default function AdminSubscribers() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/subscribers');
        if (!res.ok) throw new Error('Failed to fetch subscribers');
        const data = await res.json();
        if (!cancelled) {
          setRows(Array.isArray(data.rows) ? data.rows : []);
        }
      } catch (e) {
        if (!cancelled) setError('Could not load subscribers. Is the server running?');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const exportCsv = () => {
    const header = ['email', 'createdAt'];
    const lines = [header.join(',')].concat(
      rows.map((r) => [r.email, r.createdAt].map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','))
    );
    const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'subscribers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <main className="grow px-10 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-bold text-3xl">Subscribers</h2>
            <button
              onClick={exportCsv}
              type="button"
              className="bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50"
              disabled={rows.length === 0}
            >
              Export CSV
            </button>
          </div>
          {loading ? (
            <div className="text-gray-600">Loading…</div>
          ) : error ? (
            <div className="text-red-600">{error}</div>
          ) : rows.length === 0 ? (
            <div className="text-gray-600">No subscribers yet.</div>
          ) : (
            <div className="overflow-x-auto bg-white rounded-2xl shadow">
              <table className="min-w-full">
                <thead>
                  <tr className="text-left text-gray-600">
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.email} className="border-t">
                      <td className="px-4 py-3">{r.email}</td>
                      <td className="px-4 py-3 text-gray-600">{new Date(r.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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

