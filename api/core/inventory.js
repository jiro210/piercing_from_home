// Kho dụng cụ tiêu hao, chỉ chủ tiệm
export async function inventory(req, env, path, user) {
  if (path !== '/inventory' && path !== '/inventory/use') return null;
  const me = await user(req, env);
  if (!me.admin) throw [403, 'ADMIN_ONLY'];
  const db = env.DB;
  if (req.method !== 'POST') return { items: (await db.prepare('SELECT * FROM consumables ORDER BY id').all()).results };
  const { id, qty, code } = await req.json().catch(() => ({}));
  if (!Number.isInteger(qty) || qty < 1 || qty > 10000) throw [400, 'BAD_INPUT'];
  if (path === '/inventory') {
    await db.prepare('UPDATE consumables SET stock = stock + ? WHERE id = ?').bind(qty, Number(id)).run();
    return { ok: true };
  }
  // trigger trừ kho; ca phải đã chốt và đủ tồn
  const r = await db.prepare("INSERT OR IGNORE INTO booking_consumables (code,consumable_id,qty,created_at) SELECT b.code, c.id, ?, ? FROM bookings b, consumables c WHERE b.code = ? AND b.status = 'COMPLETED' AND c.id = ? AND c.stock >= ?").bind(qty, Date.now(), String(code), Number(id), qty).run();
  if (!r.meta.changes) throw [409, 'NOT_RECORDED'];
  return { ok: true };
}
