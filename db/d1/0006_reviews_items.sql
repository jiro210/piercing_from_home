ALTER TABLE feedback ADD COLUMN item_id TEXT;
CREATE TABLE IF NOT EXISTS item_edits (id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT, price INTEGER NOT NULL, image_key TEXT);
