import path from 'path';
import { fileURLToPath } from 'url';
import { promises as fs } from 'fs';
import initSqlJs from 'sql.js';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

const dbDir = path.join(__dirname, '..', '..', 'data');
export const dbPath = path.join(dbDir, 'subscribers.sqlite');

async function ensureDir(p) {
  try { await fs.mkdir(p, { recursive: true }); } catch {}
}

let SQL; // sql.js module
let db;  // sql.js Database instance

async function loadDb() {
  if (!SQL) {
    const wasmPath = require.resolve('sql.js/dist/sql-wasm.wasm');
    SQL = await initSqlJs({ locateFile: (f) => f === 'sql-wasm.wasm' ? wasmPath : f });
  }
  if (!db) {
    await ensureDir(dbDir);
    try {
      const data = await fs.readFile(dbPath);
      if (data && data.length > 0) {
        db = new SQL.Database(new Uint8Array(data));
      } else {
        throw new Error('empty');
      }
    } catch {
      db = new SQL.Database();
    }
    db.run(`CREATE TABLE IF NOT EXISTS subscribers (
      email TEXT PRIMARY KEY,
      createdAt TEXT NOT NULL
    );`);
    // Ensure an on-disk file exists so external tools can open it
    try { await persist(); } catch {}
  }
}

async function persist() {
  const data = db.export();
  const buf = Buffer.from(data);
  await fs.writeFile(dbPath, buf);
}

export async function addSubscriberToDb(email) {
  await loadDb();
  const stmt = db.prepare('INSERT OR IGNORE INTO subscribers(email, createdAt) VALUES (?, ?)');
  stmt.bind([email, new Date().toISOString()]);
  stmt.step();
  const changes = db.exec('SELECT changes() as c')[0]?.values?.[0]?.[0] ?? 0;
  stmt.free();
  if (changes > 0) await persist();
  return changes > 0;
}

export async function listSubscribers() {
  await loadDb();
  const res = db.exec('SELECT email, createdAt FROM subscribers ORDER BY datetime(createdAt) DESC');
  if (!res[0]) return [];
  const rows = res[0].values.map(([email, createdAt]) => ({ email, createdAt }));
  return rows;
}

export async function initDb() {
  await loadDb();
}
