import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { API, authHeader, useOnline } from './online';

type Post = { id: number; key: string; caption: string };

async function shrink(file: File): Promise<Blob> {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1400 / Math.max(img.width, img.height));
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no()), 'image/jpeg', 0.82));
}

export function Photos({ item }: { item: string }) {
  const o = useOnline();
  const [items, setItems] = useState<Post[]>([]);
  const [note, setNote] = useState('');
  const load = useCallback(() => { fetch(`${API}/posts?item=${encodeURIComponent(item)}`).then((r) => r.json()).then((d) => setItems(d.items ?? [])).catch(() => {}); }, [item]);
  useEffect(load, [load]);
  const upload = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      data.set('file', await shrink(data.get('file') as File), 'photo.jpg');
      data.set('item', item);
      const r = await fetch(API + '/posts', { method: 'POST', headers: authHeader(), body: data });
      if (!r.ok) throw new Error();
      form.reset(); setNote('Đã đăng.'); load();
    } catch { setNote('Chưa đăng được ảnh.'); }
  };
  return (
    <section aria-label="Ảnh khách" className="order-last mt-6 border-t border-[var(--color-line)] pt-4 text-sm">
      <h3 className="font-display text-xl font-semibold">Ảnh khách đã xỏ</h3>
      {!items.length && <p className="text-stone-600">Chưa có ảnh cho mẫu này.</p>}
      <div className="mt-2 grid grid-cols-3 gap-2">
        {items.map((p) => (
          <figure key={p.id}>
            <img loading="lazy" src={`${API}/img/${p.key}`} alt={p.caption || 'Ảnh khách'} className="aspect-square w-full rounded-lg object-cover" />
            {o.admin && <button type="button" className="underline" onClick={() => fetch(`${API}/posts/${p.id}/delete`, { method: 'POST', headers: authHeader() }).then(load)}>Xóa</button>}
          </figure>
        ))}
      </div>
      {o.admin && (
        <form onSubmit={upload} className="mt-3 grid gap-2">
          <input required type="file" name="file" accept="image/*" aria-label="Chọn ảnh" />
          <label className="flex items-center gap-2"><input required type="checkbox" name="consent" value="yes" />Khách đã đồng ý cho đăng ảnh</label>
          <button className="min-h-[44px] rounded-full bg-[#18181b] font-semibold text-white">Đăng ảnh cho mẫu này</button>
        </form>
      )}
      {note && <p role="status">{note}</p>}
    </section>
  );
}
