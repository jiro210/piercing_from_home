import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.js';

const sql = new DatabaseSync(':memory:');
sql.exec(readFileSync(new URL('../../db/d1/0001_init.sql', import.meta.url), 'utf8'));
for (const f of ['0002_payments_community', '0003_consumables', '0004_posts', '0005_travel_item']) sql.exec(readFileSync(new URL(`../../db/d1/${f}.sql`, import.meta.url), 'utf8'));
const stmt = (q, a = []) => ({ bind: (...v) => stmt(q, v), first: async () => sql.prepare(q).get(...a) ?? null, all: async () => ({ results: sql.prepare(q).all(...a) }), run: async () => ({ meta: sql.prepare(q).run(...a) }) });
const env = { DB: { prepare: (q) => stmt(q), batch: async (l) => Promise.all(l.map((x) => x.run())) }, GOOGLE_CLIENT_ID: 'cid', ADMIN_EMAILS: 'boss@x.test' };
globalThis.fetch = async (url) => { const who = new URL(url).searchParams.get('id_token'); return Response.json({ aud: who === 'evil' ? 'other' : 'cid', sub: who, email: `${who}@x.test`, email_verified: 'true', exp: Date.now() / 1000 + 60 }); };
const call = async (path, who, body) => { const r = await worker.fetch(new Request('https://api.test' + path, { method: body ? 'POST' : 'GET', headers: who ? { authorization: 'Bearer ' + who } : {}, body: body && JSON.stringify(body) }), env); return [r.status, await r.json()]; };
const order = { serviceId: 'svc-conch', lat: 10.77, lng: 106.7, name: 'A', phone: '0900000000', address: 'x', consent: true, start: '2027-01-05T10:00:00+07:00', total: 1 };

test('đặt lịch, trùng giờ và phân quyền', async () => {
  assert.equal((await call('/bookings'))[0], 401);
  assert.equal((await call('/bookings', 'evil'))[0], 401);
  const [s, made] = await call('/bookings', 'a', order);
  assert.deepEqual([s, made.total, made.deposit], [200, 380000, 114000]);
  assert.equal((await call('/bookings', 'b', { ...order, start: '2027-01-05T10:30:00+07:00' }))[0], 409);
  assert.equal((await call('/bookings', 'b'))[1].bookings.length, 0);
  assert.equal((await call(`/bookings/${made.code}/cancel`, 'b', {}))[0], 404);
  assert.equal((await call(`/bookings/${made.code}/status`, 'a', { status: 'DEPOSIT_PAID' }))[0], 403);
  for (const status of ['DEPOSIT_PAID', 'CONFIRMED']) assert.equal((await call(`/bookings/${made.code}/status`, 'boss', { status }))[0], 200);
  assert.equal((await call(`/bookings/${made.code}/status`, 'boss', { status: 'COMPLETED', actual: 1.5 }))[0], 400);
  assert.equal((await call(`/bookings/${made.code}/status`, 'boss', { status: 'COMPLETED', actual: 380000 }))[0], 200);
  assert.equal((await call(`/bookings/${made.code}/cancel`, 'a', {}))[0], 409);
});

test('báo đã chuyển khoản không giữ được chỗ vô hạn; chỉ nhận giờ làm việc', async () => {
  const at = (d, h) => ({ ...order, start: `2027-01-${d}T${h}:00:00+07:00` });
  for (const d of ['10', '11']) { const [, m] = await call('/bookings', 'z', at(d, '10')); assert.equal((await call(`/bookings/${m.code}/claim`, 'z', {}))[0], 200); }
  assert.equal((await call('/bookings', 'z', at('12', '10')))[0], 429);
  assert.equal((await call('/bookings', 'y', at('13', '03')))[0], 400);
  assert.equal((await call('/bookings', 'y', { ...order, start: '2031-01-01T10:00:00+07:00' }))[0], 400);
});
