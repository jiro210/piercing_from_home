// Đánh giá và nhắn tin khách ↔ tiệm
const clean = (v) => { if (typeof v !== 'string' || !v.trim() || v.length > 500) throw [400, 'BAD_INPUT']; return v.trim(); };
export async function community(req, env, path, user) {
  if (!path.startsWith('/feedback') && path !== '/messages') return null;
  const db = env.DB;
  const post = req.method === 'POST';
  const anonymous = !req.headers.get('authorization');
  if (path === '/feedback' && !post && anonymous) return { items: (await db.prepare("SELECT id,name,rating,text,status FROM feedback WHERE status='APPROVED' ORDER BY id DESC LIMIT 20").all()).results };
  const me = await user(req, env);
  const body = post ? await req.json().catch(() => ({})) : {};
  const now = Date.now();
  const recent = async (table, ms) => (await db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE user_id=? AND created_at>?`).bind(me.id, now - ms).first()).n;
  if (path === '/feedback') {
    if (!post) return { items: (await db.prepare(`SELECT id,name,rating,text,status FROM feedback WHERE status='APPROVED'${me.admin ? " OR status='PENDING'" : ''} ORDER BY id DESC LIMIT 30`).all()).results };
    if (!Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) throw [400, 'BAD_INPUT'];
    if (await recent('feedback', 86400000) >= 3) throw [429, 'TOO_MANY'];
    await db.prepare("INSERT INTO feedback (user_id,name,rating,text,status,created_at) VALUES (?,?,?,?,'PENDING',?)").bind(me.id, clean(body.name).slice(0, 60), body.rating, clean(body.text), now).run();
    return { ok: true };
  }
  const one = path.match(new RegExp('^/feedback/([0-9]+)$'));
  if (one && post) {
    if (!me.admin) throw [403, 'ADMIN_ONLY'];
    if (!['APPROVED', 'HIDDEN'].includes(body.status)) throw [400, 'BAD_INPUT'];
    await db.prepare('UPDATE feedback SET status=? WHERE id=?').bind(body.status, Number(one[1])).run();
    return { ok: true };
  }
  if (path !== '/messages') throw [404, 'NOT_FOUND'];
  if (!post) {
    const q = me.admin ? db.prepare('SELECT * FROM messages ORDER BY id DESC LIMIT 200') : db.prepare('SELECT * FROM messages WHERE user_id=? ORDER BY id DESC LIMIT 100').bind(me.id);
    return { admin: me.admin, items: (await q.all()).results.reverse() };
  }
  const text = clean(body.text);
  if (me.admin && body.to) {
    const to = await db.prepare('SELECT email FROM messages WHERE user_id=? LIMIT 1').bind(String(body.to)).first();
    if (!to) throw [404, 'NOT_FOUND'];
    await db.prepare('INSERT INTO messages (user_id,email,from_admin,text,created_at) VALUES (?,?,1,?,?)').bind(String(body.to), to.email, text, now).run();
  } else {
    if (await recent('messages', 600000) >= 20) throw [429, 'TOO_MANY'];
    await db.prepare('INSERT INTO messages (user_id,email,from_admin,text,created_at) VALUES (?,?,0,?,?)').bind(me.id, me.email, text, now).run();
  }
  return { ok: true };
}
