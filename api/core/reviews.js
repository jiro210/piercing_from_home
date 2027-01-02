// Đánh giá chỉ cho khách đã hoàn tất dịch vụ; chủ tiệm sửa thông tin sản phẩm
export async function reviews(req, env, path, user, stripExif) {
  const db = env.DB;
  const post = req.method === 'POST';
  if (path === '/feedback' && post) throw [403, 'USE_REVIEWS'];
  if (path === '/items') return { items: (await db.prepare('SELECT * FROM item_edits').all()).results };
  if (path === '/reviews' && !post) {
    const item = new URL(req.url).searchParams.get('item') || '';
    return { items: (await db.prepare("SELECT id,name,rating,text FROM feedback WHERE item_id=? AND status='APPROVED' ORDER BY id DESC LIMIT 20").bind(item).all()).results };
  }
  if (path !== '/reviews' && path !== '/reviews/mine' && path !== '/admin/item') return null;
  const me = await user(req, env);
  if (path === '/reviews/mine') return { items: (await db.prepare("SELECT DISTINCT s.id, s.name, (SELECT COUNT(*) FROM feedback f WHERE f.user_id=b.user_id AND f.item_id=s.id) AS done FROM bookings b JOIN services s ON s.id=b.service_id WHERE b.user_id=? AND b.status='COMPLETED'").bind(me.id).all()).results };
  if (path === '/reviews') {
    const { item, rating, text, name } = await req.json().catch(() => ({}));
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || typeof text !== 'string' || !text.trim() || text.length > 500 || typeof name !== 'string' || !name.trim()) throw [400, 'BAD_INPUT'];
    // một câu lệnh: phải có đơn đã hoàn tất và chưa đánh giá dịch vụ này
    const r = await db.prepare("INSERT INTO feedback (user_id,name,rating,text,status,created_at,item_id) SELECT ?1,?2,?3,?4,'PENDING',?5,?6 WHERE EXISTS (SELECT 1 FROM bookings WHERE user_id=?1 AND service_id=?6 AND status='COMPLETED') AND NOT EXISTS (SELECT 1 FROM feedback WHERE user_id=?1 AND item_id=?6)").bind(me.id, name.trim().slice(0, 60), rating, text.trim(), Date.now(), String(item)).run();
    if (!r.meta.changes) throw [403, 'NOT_ALLOWED'];
    return { ok: true };
  }
  if (!me.admin) throw [403, 'ADMIN_ONLY'];
  const form = await req.formData();
  const id = String(form.get('id') || '').slice(0, 60);
  const name = String(form.get('name') || '').trim().slice(0, 100);
  const description = String(form.get('description') || '').trim().slice(0, 600);
  const price = Number(form.get('price'));
  if (!id || !name || !Number.isInteger(price) || price < 0 || price > 50000000 || price % 1000) throw [400, 'BAD_INPUT'];
  const file = form.get('file');
  let key = null;
  if (file && typeof file !== 'string' && file.size) {
    const bytes = file.size <= 1500000 ? stripExif(new Uint8Array(await file.arrayBuffer())) : null;
    if (!bytes) throw [400, 'BAD_IMAGE'];
    key = crypto.randomUUID() + '.jpg';
    await env.GALLERY.put(key, bytes);
  }
  await db.batch([
    db.prepare('INSERT INTO item_edits (id,name,description,price,image_key) VALUES (?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, description=excluded.description, price=excluded.price, image_key=COALESCE(excluded.image_key, image_key)').bind(id, name, description, price, key),
    db.prepare('UPDATE services SET price=? WHERE id=?').bind(price, id),
  ]);
  return { ok: true };
}
