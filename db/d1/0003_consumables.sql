CREATE TABLE IF NOT EXISTS consumables (id INTEGER PRIMARY KEY, name TEXT UNIQUE, unit TEXT, stock INTEGER NOT NULL CHECK (stock >= 0));
CREATE TABLE IF NOT EXISTS booking_consumables (code TEXT, consumable_id INTEGER, qty INTEGER, created_at INTEGER, PRIMARY KEY (code, consumable_id));
CREATE TRIGGER IF NOT EXISTS use_stock AFTER INSERT ON booking_consumables BEGIN UPDATE consumables SET stock = stock - NEW.qty WHERE id = NEW.consumable_id; END;
INSERT OR IGNORE INTO consumables (name,unit,stock) VALUES ('Kim xỏ vô trùng','cái',0),('Găng tay y tế','đôi',0),('Gạc vô trùng','gói',0),('Miếng sát khuẩn','miếng',0),('Bút đánh dấu vô trùng','cái',0);
