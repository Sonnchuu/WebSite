// Minimal IndexedDB wrapper to store newsletter subscribers
const DB_NAME = 'turnover-db';
const API_ENDPOINT = '/api/subscribe';
const DB_VERSION = 1;
const STORE = 'subscribers';

function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      return reject(new Error('IndexedDB not supported'));
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'email' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('DB open error'));
  });
}

export async function addSubscriber(email) {
  // First try to persist server-side to a file
  try {
    const res = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (res.ok) return true;
  } catch {}

  // Fallback: IndexedDB/local storage (client-side)
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      store.put({ email, createdAt: new Date().toISOString() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('TX error'));
      tx.onabort = () => reject(tx.error || new Error('TX abort'));
    });
    return true;
  } catch (e) {
    try {
      const key = 'subscribers_fallback';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      const exists = list.some((it) => it.email === email);
      if (!exists) {
        list.push({ email, createdAt: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(list));
      }
      return true;
    } catch {
      return false;
    }
  }
}
