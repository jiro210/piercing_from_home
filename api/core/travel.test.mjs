import { test } from 'node:test';
import assert from 'node:assert/strict';
import { travel, geo } from './travel.js';
let row = null;
const env = { DB: { prepare: () => ({ first: async () => row, bind: () => ({ run: async () => {} }) }) } };
test('phí', async () => {
  assert.deepEqual(await geo(env, 10.77, 106.7), { id: 3, fee: 0, km: null });
  row = { lat: 10.77, lng: 106.7, base: 20000, per_km: 5000, free_km: 2, max_km: 30 };
  assert.equal((await geo(env, 10.77, 106.7)).fee, 20000);
  const far = await geo(env, 10.82, 106.7);
  assert.equal(far.fee, Math.ceil((20000 + (far.km - 2) * 5000) / 1000) * 1000);
  await assert.rejects(geo(env, 21, 105.8));
  await assert.rejects(geo(env, undefined, 1));
  await assert.rejects(travel(new Request('https://x/admin/travel'), env, '/admin/travel', async () => ({ admin: false })));
});
