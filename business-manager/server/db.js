const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const dir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dir, {recursive:true});
const db = new Database(path.join(dir, 'business.sqlite'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'owner', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS invoices(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), type TEXT NOT NULL, supplier TEXT, invoice_number TEXT, invoice_date TEXT, due_date TEXT, net REAL DEFAULT 0, vat REAL DEFAULT 0, gross REAL DEFAULT 0, currency TEXT DEFAULT 'EUR', status TEXT DEFAULT 'open', file_path TEXT, ocr_text TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id,type,supplier,invoice_number));
CREATE TABLE IF NOT EXISTS invoice_items(id INTEGER PRIMARY KEY, invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE, name TEXT NOT NULL, description TEXT, quantity REAL DEFAULT 1, unit_price REAL DEFAULT 0, net REAL DEFAULT 0, vat_rate REAL DEFAULT 19, vat REAL DEFAULT 0, gross REAL DEFAULT 0);
CREATE TABLE IF NOT EXISTS transactions(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), kind TEXT NOT NULL, category TEXT, description TEXT, amount REAL NOT NULL, vat_rate REAL DEFAULT 0, date TEXT NOT NULL, invoice_id INTEGER REFERENCES invoices(id), created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), name TEXT NOT NULL, sku TEXT, supplier TEXT, purchase_quantity REAL DEFAULT 0, purchase_price REAL DEFAULT 0, net_price REAL DEFAULT 0, gross_price REAL DEFAULT 0, vat_rate REAL DEFAULT 19, stock REAL DEFAULT 0, last_purchase_date TEXT, UNIQUE(user_id,sku));
CREATE TABLE IF NOT EXISTS suppliers(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), name TEXT NOT NULL, address TEXT, email TEXT, phone TEXT, UNIQUE(user_id,name));
CREATE INDEX IF NOT EXISTS idx_invoice_user_date ON invoices(user_id,invoice_date);
CREATE INDEX IF NOT EXISTS idx_tx_user_date ON transactions(user_id,date);
`);
module.exports = db;
