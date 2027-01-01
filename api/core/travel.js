// Phí đi lại theo km, tính ở server từ vị trí tiệm do chủ tiệm đặt
const rad = (d) => (d * Math.PI) / 180;
export async function geo(env, lat, lng) {
  if (typeof lat !== 'number' || typeof lng !== 'number' || !(Math.abs(lat) <= 90 && Math.abs(lng) <= 180)) throw [400, 'BAD_LOCATION'];
  const s = await env.DB.prepare('SELECT * FROM travel WHERE id=1').first();
  if (!s) return { id: 3, fee: 0, km: null };
  const h = Math.sin(rad(lat - s.lat) / 2) ** 2 + Math.cos(rad(s.lat)) * Math.cos(rad(lat)) * Math.sin(rad(lng - s.lng) / 2) ** 2;
  const km = Math.round(12742 * Math.asin(Math.sqrt(h)) * 1.3 * 10) / 10; // 1.3: ước lượng đường đi thực tế
  if (km > s.max_km) throw [400, 'TOO_FAR'];
  return { id: 3, km, fee: Math.ceil((s.base + Math.max(0, km - s.free_km) * s.per_km) / 1000) * 1000 };
}
export async function travel(req, env, path, user) {
  if (path === '/quote') {
    const q = new URL(req.url).searchParams;
    const { km, fee } = await geo(env, parseFloat(q.get('lat')), parseFloat(q.get('lng')));
    return { km, fee };
  }
  if (path !== '/admin/travel') return null;
  const me = await user(req, env);
  if (!me.admin) throw [403, 'ADMIN_ONLY'];
  if (req.method !== 'POST') return { settings: await env.DB.prepare('SELECT * FROM travel WHERE id=1').first() };
  const b = await req.json().catch(() => ({}));
  const v = ['lat', 'lng', 'base', 'per_km', 'free_km', 'max_km'].map((k) => b[k]);
  if (!v.every(Number.isFinite) || Math.abs(v[0]) > 90 || Math.abs(v[1]) > 180 || v.slice(2).some((n) => n < 0 || n > 10000000)) throw [400, 'BAD_INPUT'];
  await env.DB.prepare('INSERT OR REPLACE INTO travel (id,lat,lng,base,per_km,free_km,max_km) VALUES (1,?,?,?,?,?,?)').bind(...v).run();
  return { ok: true };
}
