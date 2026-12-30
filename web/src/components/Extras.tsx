import { useEffect, useState } from 'react';
import { DEMO_CATALOG } from '../data/demoCatalog';

const KEY = 'pfh-fav';
const read = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; } };
const toggle = (id: string) => {
  const now = read();
  try { localStorage.setItem(KEY, JSON.stringify(now.includes(id) ? now.filter((x) => x !== id) : [...now, id])); } catch { /* chế độ riêng tư */ }
  dispatchEvent(new Event(KEY));
};
function useFav() {
  const [list, setList] = useState(read);
  useEffect(() => { const f = () => setList(read()); addEventListener(KEY, f); return () => removeEventListener(KEY, f); }, []);
  return list;
}

export function Heart({ id }: { id: string }) {
  const on = useFav().includes(id);
  return <button type="button" aria-pressed={on} aria-label="Lưu mẫu yêu thích" onClick={() => toggle(id)} className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/90 text-xl shadow">{on ? '♥' : '♡'}</button>;
}

export function MySet() {
  const items = useFav().flatMap((id) => DEMO_CATALOG.filter((i) => i.id === id));
  return (
    <section aria-label="Bộ phối của bạn" className="mt-10 rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
      <h2 className="font-display text-2xl font-semibold">Bộ phối của bạn</h2>
      {!items.length && <p className="text-stone-600">Bấm ♡ trên mẫu bạn thích để phối thử nhiều vị trí và khuyên.</p>}
      <ul>{items.map((i) => <li key={i.id} className="flex items-center justify-between gap-2 border-b border-[var(--color-line)] py-1"><span>{i.name}</span><span className="flex items-center gap-2"><b>{i.priceVnd.toLocaleString('vi-VN')}đ</b><button type="button" aria-label={'Bỏ ' + i.name} className="size-11" onClick={() => toggle(i.id)}>✕</button></span></li>)}</ul>
      {items.length > 0 && <p className="mt-2 flex items-center justify-between"><b>Tạm tính {items.reduce((n, i) => n + i.priceVnd, 0).toLocaleString('vi-VN')}đ</b><a href="/dat-lich" className="rounded-full bg-[#18181b] px-5 py-3 font-semibold text-white">Đặt lịch</a></p>}
    </section>
  );
}

// phóng to ảnh khách: bấm để mở, bấm lại hoặc Esc để đóng
addEventListener('click', (e) => {
  const img = e.target as HTMLImageElement;
  if (img.tagName !== 'IMG' || !img.src.includes('/img/') || img.closest('.zoom')) return;
  const box = document.body.appendChild(Object.assign(document.createElement('button'), { type: 'button', className: 'zoom', ariaLabel: 'Đóng ảnh' }));
  box.appendChild(Object.assign(document.createElement('img'), { src: img.src, alt: img.alt }));
  const close = () => { box.remove(); removeEventListener('keydown', key); };
  const key = (k: KeyboardEvent) => { if (k.key === 'Escape') close(); };
  box.onclick = close;
  addEventListener('keydown', key);
  box.focus();
});

export function ShopByHole({ spot }: { spot: string }) {
  const hole = ['Rốn', 'Lưỡi', 'Septum', 'mày', 'Industrial'].find((k) => spot.includes(k)) ?? (spot.includes('Nostril') ? 'mũi' : '');
  const match = new RegExp(hole || 'Nụ|Khoen|Labret', 'i');
  const list = DEMO_CATALOG.filter((i) => i.category === 'product' && match.test(i.name)).slice(0, 3);
  if (!list.length) return null;
  return <div className="mt-3"><b>Khuyên hợp vị trí này</b><ul>{list.map((i) => <li key={i.id}>{i.name} · {i.priceVnd.toLocaleString('vi-VN')}đ</li>)}</ul></div>;
}
