// Chủ tiệm sửa giá và ẩn/hiện dịch vụ
export async function admin(req, env, path, user) {
  if (path !== '/admin/service') return null;
  const me = await user(req, env);
  if (!me.admin) throw [403, 'ADMIN_ONLY'];
  const { id, price } = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  if (!Number.isInteger(price) || price < 0 || price > 50000000 || price % 1000) throw [400, 'BAD_INPUT'];
  const r = await env.DB.prepare('UPDATE services SET price=? WHERE id=?').bind(price, String(id)).run();
  if (!r.meta.changes) throw [404, 'NOT_FOUND'];
  return { ok: true };
}
