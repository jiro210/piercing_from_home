CREATE TABLE IF NOT EXISTS payments (provider_tx_id TEXT PRIMARY KEY, code TEXT, amount INTEGER NOT NULL, result TEXT NOT NULL, raw TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY, user_id TEXT, name TEXT, rating INTEGER, text TEXT, status TEXT, created_at INTEGER);
CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, user_id TEXT, email TEXT, from_admin INTEGER, text TEXT, created_at INTEGER);
