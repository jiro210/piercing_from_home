import { test } from 'node:test';
import assert from 'node:assert/strict';
import { admin } from './admin.js';
const env = { DB: { prepare: () => ({ bind: () => ({ run: async () => ({ meta: { changes: 1 } }) }) }) } };
const call = (isAdmin, price) => admin(new Request('https://x/admin/service', { method: 'POST', body: JSON.stringify({ id: 's', price }) }), env, '/admin/service', async () => ({ admin: isAdmin })).catch((e) => e[0]);
test('giá', async () => {
  assert.equal(await call(false, 1000), 403);
  for (const bad of [-1000, 1500, '1000', 6e7]) assert.equal(await call(true, bad), 400);
  assert.deepEqual(await call(true, 250000), { ok: true });
});
