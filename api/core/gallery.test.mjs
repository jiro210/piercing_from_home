import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gallery, stripExif } from './gallery.js';
const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0, 4, 7, 7, 0xff, 0xda, 0, 2, 0xff, 0xd9]);
test('ảnh', async () => {
  assert.deepEqual([...stripExif(jpg)], [0xff, 0xd8, 0xff, 0xda, 0, 2, 0xff, 0xd9]);
  assert.equal(stripExif(new Uint8Array([1, 2, 3, 4])), null);
  const form = new FormData(); form.append('file', new Blob([jpg]), 'a.jpg'); form.append('consent', 'yes');
  const r = await gallery(new Request('https://x/posts', { method: 'POST', body: form }), {}, async () => ({ admin: false }), {});
  assert.equal(r.status, 403);
});
