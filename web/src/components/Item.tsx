import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { CatalogItem } from '../data/demoCatalog';
import { API, authFetch, authHeader, useOnline } from './online';

type Review = { id: number; name: string; rating: number; text: string; status?: string };
const field = 'min-h-[44px] w-full rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm';
const btn = 'min-h-[44px] rounded-full bg-[#18181b] px-5 text-sm font-semibold text-white';
const stars = (n: number) => <span className="text-[var(--color-bronze)]">{'★'.repeat(n) + '☆'.repeat(5 - n)}</span>;

export function ItemReviews({ item }: { item: string }) {
  const [list, setList] = useState<Review[]>([]);
  useEffect(() => { fetch(`${API}/reviews?item=${encodeURIComponent(item)}`).then((r) => r.json()).then((d) => setList(d.items ?? [])).catch(() => {}); }, [item]);
  return (
    <section aria-label="Đánh giá" className="order-last mt-4 text-sm">
      <h3 className="font-display text-xl font-semibold">Đánh giá của khách</h3>
      {!list.length && <p className="text-stone-600">Chưa có đánh giá. Khách đã dùng dịch vụ đánh giá ở mục Tài khoản.</p>}
      {list.map((r) => <p key={r.id} className="border-b border-[var(--color-line)] py-2"><b>{r.name}</b> {stars(r.rating)}<br />{r.text}</p>)}
    </section>
  );
}

export function AccountReviews() {
  const o = useOnline();
  const [mine, setMine] = useState<{ id: string; name: string; done: number }[]>([]);
  const [pending, setPending] = useState<Review[]>([]);
  const [note, setNote] = useState('');
  const load = useCallback(() => {
    authFetch('/reviews/mine').then((d) => setMine(d.items)).catch(() => {});
    if (o.admin) authFetch('/feedback').then((d) => setPending(d.items.filter((r: Review) => r.status === 'PENDING'))).catch(() => {});
  }, [o.admin]);
  useEffect(() => { if (o.signedIn) load(); }, [o.signedIn, load]);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    authFetch('/reviews', { item: d.get('item'), name: d.get('name'), rating: Number(d.get('rating')), text: d.get('text') }).then(() => { setNote('Đã gửi, tiệm sẽ duyệt.'); load(); }).catch(() => setNote('Chưa gửi được.'));
  };
  if (!o.signedIn) return null;
  const open = mine.filter((m) => !m.done);
  return (
    <section aria-label="Đánh giá của tôi" className="my-3 rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
      <h2 className="font-display text-2xl font-semibold">Đánh giá dịch vụ</h2>
      {!open.length && <p className="text-stone-600">Bạn đánh giá được sau khi một ca xỏ hoàn tất.</p>}
      {open.length > 0 && (
        <form onSubmit={send} className="mt-2 grid gap-2">
          <select name="item" className={field} aria-label="Dịch vụ">{open.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
          <select name="rating" className={field} aria-label="Số sao">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} sao</option>)}</select>
          <input required maxLength={60} name="name" className={field} placeholder="Tên hiển thị" aria-label="Tên hiển thị" />
          <input required maxLength={500} name="text" className={field} placeholder="Cảm nhận của bạn" aria-label="Cảm nhận" />
          <button className={btn}>Gửi đánh giá</button>
        </form>
      )}
      {pending.map((r) => (
        <p key={r.id} className="mt-3 border-t border-[var(--color-line)] pt-2"><b>{r.name}</b> {stars(r.rating)}<br />{r.text}<br />
          {['APPROVED', 'HIDDEN'].map((s) => <button key={s} type="button" className="mr-4 min-h-[44px] underline" onClick={() => authFetch(`/feedback/${r.id}`, { status: s }).then(load)}>{s === 'APPROVED' ? 'Duyệt' : 'Ẩn'}</button>)}
        </p>
      ))}
      {note && <p role="status">{note}</p>}
    </section>
  );
}

export async function applyEdits() {
  try {
    const { items } = await (await fetch(API + '/items', { signal: AbortSignal.timeout(1500) })).json();
    const { DEMO_CATALOG } = await import('../data/demoCatalog');
    for (const e of items as { id: string; name: string; description: string; price: number; image_key: string | null }[]) {
      DEMO_CATALOG.filter((i) => i.id === e.id).forEach((i) => Object.assign(i, { name: e.name, description: e.description || i.description, priceVnd: e.price }, e.image_key ? { imageUrl: `${API}/img/${e.image_key}` } : {}));
    }
  } catch { /* giữ dữ liệu có sẵn */ }
}

export function EditItem({ item }: { item: CatalogItem }) {
  const o = useOnline();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  if (!o.admin) return null;
  const save = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set('id', item.id);
    try {
      const file = data.get('file') as File;
      if (file.size) {
        const img = await createImageBitmap(file);
        const k = Math.min(1, 1200 / Math.max(img.width, img.height));
        const c = Object.assign(document.createElement('canvas'), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        data.set('file', await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no()), 'image/jpeg', 0.84)), 'item.jpg');
      }
      const r = await fetch(API + '/admin/item', { method: 'POST', headers: authHeader(), body: data });
      if (!r.ok) throw new Error();
      setNote('Đã lưu. Đang tải lại…');
      setTimeout(() => location.reload(), 800);
    } catch { setNote('Chưa lưu được. Giá phải tròn nghìn.'); }
  };
  return (
    <div className="mb-3 text-sm">
      <button type="button" aria-expanded={open} className="min-h-[44px] rounded-full border border-[#18181b] px-4 font-semibold" onClick={() => setOpen(!open)}>✎ Sửa sản phẩm</button>
      {open && (
        <form onSubmit={save} className="mt-2 grid gap-2">
          <input required name="name" maxLength={100} defaultValue={item.name} className={field} aria-label="Tên" />
          <textarea name="description" maxLength={600} defaultValue={item.description} rows={3} className={field} aria-label="Mô tả" />
          <input required name="price" type="number" min="0" step="1000" defaultValue={item.priceVnd} className={field} aria-label="Giá" />
          <input type="file" name="file" accept="image/*" aria-label="Ảnh mới" />
          <button className={btn}>Lưu thay đổi</button>
          {note && <p role="status">{note}</p>}
        </form>
      )}
    </div>
  );
}
