// Gallery ảnh khách trên R2. Chỉ chủ tiệm đăng, bắt buộc có đồng ý, server bỏ EXIF.
export function stripExif(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  const keep = [b.subarray(0, 2)];
  let i = 2;
  while (i + 4 <= b.length && b[i] === 0xff) {
    const m = b[i + 1];
    if (m === 0xda) { keep.push(b.subarray(i)); return new Uint8Array(keep.flatMap((p) => Array.from(p))); }
    const end = i + 2 + (b[i + 2] << 8) + b[i + 3];
    if (!((m >= 0xe1 && m <= 0xef) || m === 0xfe)) keep.push(b.subarray(i, end));
    i = end;
  }
  return null;
}
export async function gallery(req, env, user, headers) {
  const path = new URL(req.url).pathname;
  if (!path.startsWith('/posts') && !path.startsWith('/img/')) return null;
  const json = (body, status = 200) => Response.json(body, { status, headers });
  try {
    if (path.startsWith('/img/')) {
      const o = await env.GALLERY.get(path.slice(5));
      return o ? new Response(o.body, { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=3600' } }) : json({ error: 'NOT_FOUND' }, 404);
    }
    if (req.method === 'GET') return json({ items: (await env.DB.prepare('SELECT id,key,caption FROM posts WHERE item_id=? ORDER BY id DESC LIMIT 30').bind(new URL(req.url).searchParams.get('item') || '').all()).results });
    const me = await user(req, env);
    if (!me.admin) return json({ error: 'ADMIN_ONLY' }, 403);
    const del = path.match(new RegExp('^/posts/([0-9]+)/delete$'));
    if (del) {
      const row = await env.DB.prepare('SELECT key FROM posts WHERE id=?').bind(Number(del[1])).first();
      if (row) { await env.GALLERY.delete(row.key); await env.DB.prepare('DELETE FROM posts WHERE id=?').bind(Number(del[1])).run(); }
      return json({ ok: true });
    }
    const form = await req.formData();
    const file = form.get('file');
    if (form.get('consent') !== 'yes' || !file || typeof file === 'string' || file.size > 1500000) return json({ error: 'BAD_INPUT' }, 400);
    const bytes = stripExif(new Uint8Array(await file.arrayBuffer()));
    if (!bytes) return json({ error: 'NOT_JPEG' }, 400);
    const key = crypto.randomUUID() + '.jpg';
    await env.GALLERY.put(key, bytes);
    await env.DB.prepare('INSERT INTO posts (key,caption,consent_at,item_id) VALUES (?,?,?,?)').bind(key, String(form.get('caption') || '').slice(0, 120), Date.now(), String(form.get('item') || '').slice(0, 60)).run();
    return json({ ok: true });
  } catch (e) {
    const [status, error] = Array.isArray(e) ? e : [500, 'SERVER_ERROR'];
    return json({ error }, status);
  }
}
