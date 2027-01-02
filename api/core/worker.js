import { reviews } from './reviews.js';
import { stripExif } from './gallery.js';
import { travel, geo } from './travel.js';
import { admin } from './admin.js';
import { gallery } from './gallery.js';
import { sepay, notify } from './sepay.js';
import { community } from './community.js';
import { inventory } from './inventory.js';
// API đặt lịch: Cloudflare Worker + D1. Giá, phí, cọc và quyền đều tính ở server.
const HOUR = 3600000;
const ACTIVE = "('AWAITING_DEPOSIT','DEPOSIT_PAID','CONFIRMED','NEEDS_ADMIN_REVIEW')";
const NEXT = { DEPOSIT_PAID: ['AWAITING_DEPOSIT', 'NEEDS_ADMIN_REVIEW'], CONFIRMED: ['DEPOSIT_PAID'], COMPLETED: ['CONFIRMED'] };

async function user(req, env) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!env.GOOGLE_CLIENT_ID) throw [503, 'AUTH_NOT_CONFIGURED'];
  if (!token) throw [401, 'LOGIN_REQUIRED'];
  const res = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(token));
  const t = res.ok ? await res.json() : {};
  if (t.aud !== env.GOOGLE_CLIENT_ID || String(t.email_verified) !== 'true' || !(Number(t.exp) * 1000 > Date.now())) throw [401, 'BAD_TOKEN'];
  const admins = (env.ADMIN_EMAILS || '').toLowerCase().split(',').map((s) => s.trim());
  return { id: t.sub, email: t.email, admin: admins.includes(t.email.toLowerCase()) };
}

const text = (v, max) => {
  if (typeof v !== 'string' || !v.trim() || v.length > max) throw [400, 'BAD_INPUT'];
  return v.trim();
};

async function route(req, env) {
  const { pathname } = new URL(req.url);
  const db = env.DB;
  const now = Date.now();
  if (req.method === 'GET' && pathname === '/catalog') {
    return {
      services: (await db.prepare('SELECT id,name,price,minutes FROM services WHERE active=1').all()).results,
      zones: (await db.prepare('SELECT id,name,fee FROM zones WHERE active=1').all()).results,
    };
  }
  if (req.method === 'GET' && pathname === '/payinfo') return { bank: env.PAY_BANK || '', account: env.PAY_ACCOUNT || '', holder: env.PAY_NAME || '' };
  const rated = await reviews(req, env, pathname, user, stripExif);
  if (rated) return rated;
  const extra = await community(req, env, pathname, user);
  if (extra) return extra;
  const stock = await inventory(req, env, pathname, user);
  if (stock) return stock;
  const edited = await admin(req, env, pathname, user);
  if (edited) return edited;
  const trip = await travel(req, env, pathname, user);
  if (trip) return trip;
  if (!pathname.startsWith('/bookings')) throw [404, 'NOT_FOUND'];
  const me = await user(req, env);
  await db.prepare("UPDATE bookings SET status='EXPIRED' WHERE status='AWAITING_DEPOSIT' AND hold_until < ?").bind(now).run();

  if (req.method === 'GET' && pathname === '/bookings') {
    const q = me.admin ? db.prepare('SELECT * FROM bookings ORDER BY start_at DESC LIMIT 200') : db.prepare('SELECT * FROM bookings WHERE user_id=? ORDER BY start_at DESC LIMIT 100').bind(me.id);
    return { admin: me.admin, bookings: (await q.all()).results };
  }
  if (req.method !== 'POST') throw [404, 'NOT_FOUND'];
  const body = await req.json().catch(() => ({}));

  if (pathname === '/bookings') {
    const s = await db.prepare('SELECT * FROM services WHERE id=? AND active=1').bind(String(body.serviceId)).first();
    const z = await geo(env, body.lat, body.lng);
    const start = Date.parse(body.start);
    if (!s || !z || !(start > now) || body.consent !== true) throw [400, 'BAD_INPUT'];
    const hour = new Date(start + 7 * HOUR).getUTCHours(); // giờ Việt Nam
    if (hour < 8 || hour > 19 || start - now > 90 * 24 * HOUR) throw [400, 'BAD_TIME'];
    const phone = text(body.phone, 10);
    if (!/^0\d{9}$/.test(phone)) throw [400, 'BAD_PHONE'];
    const health = JSON.stringify(Array.isArray(body.health) ? body.health.slice(0, 10).map((h) => text(h, 80)) : []);
    const open = await db.prepare("SELECT COUNT(*) AS n FROM bookings WHERE user_id=? AND status IN ('AWAITING_DEPOSIT','NEEDS_ADMIN_REVIEW')").bind(me.id).first();
    if (open.n >= 2) throw [429, 'TOO_MANY_HOLDS'];
    const code = 'PX' + crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
    const end = start + s.minutes * 60000;
    const total = s.price + z.fee;
    const deposit = Math.ceil((total * 30) / 100 / 1000) * 1000;
    // một câu lệnh duy nhất: kiểm tra trùng giờ và ghi cùng lúc
    const r = await db.prepare(`INSERT INTO bookings (code,user_id,email,service_id,zone_id,name,phone,address,health,start_at,end_at,total,deposit,hold_until,status)
      SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,'AWAITING_DEPOSIT' WHERE NOT EXISTS (SELECT 1 FROM bookings WHERE status IN ${ACTIVE} AND start_at < ? AND end_at > ?)`)
      .bind(code, me.id, me.email, s.id, z.id, text(body.name, 80), phone, text(body.address, 200), health, start, end, total, deposit, now + 600000, end, start).run();
    if (!r.meta.changes) throw [409, 'SLOT_TAKEN'];
    await notify(env, `Đơn mới ${code}, cọc ${deposit}đ`);
    return { code, total, deposit, holdUntil: now + 600000 };
  }

  const m = pathname.match(/^\/bookings\/(PX[0-9A-F]{8})\/(cancel|status|claim)$/);
  if (!m) throw [404, 'NOT_FOUND'];
  const b = await db.prepare('SELECT * FROM bookings WHERE code=?').bind(m[1]).first();
  if (!b || (!me.admin && b.user_id !== me.id)) throw [404, 'NOT_FOUND'];
  let status, actual = null, note = null;
  if (m[2] === 'claim') {
    if (b.status !== 'AWAITING_DEPOSIT' || b.user_id !== me.id) throw [409, 'BAD_STATE'];
    status = 'NEEDS_ADMIN_REVIEW'; note = 'Khách báo đã chuyển khoản';
  } else if (m[2] === 'cancel') {
    if (!ACTIVE.includes(`'${b.status}'`)) throw [409, 'BAD_STATE'];
    const free = me.admin || b.status === 'AWAITING_DEPOSIT' || b.start_at - now >= 24 * HOUR;
    status = free ? 'CANCELLED' : 'NEEDS_ADMIN_REVIEW';
    if (b.status !== 'AWAITING_DEPOSIT') note = free ? 'Hoàn cọc thủ công' : 'Khách hủy dưới 24 giờ';
  } else {
    if (!me.admin) throw [403, 'ADMIN_ONLY'];
    status = body.status;
    if (!NEXT[status]?.includes(b.status)) throw [409, 'BAD_STATE'];
    if (status === 'COMPLETED') {
      actual = body.actual;
      if (!Number.isInteger(actual) || actual < 0) throw [400, 'BAD_INPUT'];
    }
  }
  const r = await db.prepare('UPDATE bookings SET status=?, actual=?, note=? WHERE code=? AND status=?').bind(status, actual, note, b.code, b.status).run();
  if (!r.meta.changes) throw [409, 'BAD_STATE'];
  return { code: b.code, status };
}

export default {
  async fetch(req, env) {
    if (req.method === 'POST' && new URL(req.url).pathname === '/webhook/sepay') return sepay(req, env);
    const origin = req.headers.get('origin') || '';
    const ok = /^https:\/\/piercing-from-home-dem[a-z0-9-]*\.vercel\.app$/.test(origin) || origin === 'http://localhost:5173' || origin === 'https://piercing.jiro.id.vn';
    const headers = ok ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'authorization,content-type', vary: 'origin' } : {};
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    const photo = await gallery(req, env, user, headers);
    if (photo) return photo;
    try {
      return Response.json(await route(req, env), { headers });
    } catch (e) {
      const [status, error] = Array.isArray(e) ? e : [500, 'SERVER_ERROR'];
      return Response.json({ error }, { status, headers });
    }
  },
};
