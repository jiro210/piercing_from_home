import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { authFetch } from './online';

type Item = { id: number; name: string; unit: string; stock: number };
const field = 'min-h-[44px] rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm';
const btn = 'min-h-[44px] rounded-full border border-[var(--color-line)] px-4 text-sm font-semibold';

export function Inventory({ done }: { done: string[] }) {
  const [items, setItems] = useState<Item[]>([]);
  const [note, setNote] = useState('');
  const load = useCallback(() => { authFetch('/inventory').then((d) => setItems(d.items)).catch(() => setNote('Chưa tải được kho.')); }, []);
  useEffect(load, [load]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const code = String(d.get('code'));
    setNote('');
    authFetch(code ? '/inventory/use' : '/inventory', { id: Number(d.get('id')), qty: Number(d.get('qty')), code: code || undefined })
      .then(() => { setNote(code ? `Đã trừ kho cho ca ${code}.` : 'Đã nhập kho.'); load(); })
      .catch(() => setNote('Không ghi được: thiếu tồn kho hoặc ca này đã ghi dụng cụ đó.'));
  };
  return (
    <section aria-label="Kho dụng cụ" className="rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
      <h2 className="font-display text-2xl font-semibold">Kho dụng cụ</h2>
      <ul className="my-2">{items.map((i) => <li key={i.id} className="flex justify-between border-b border-[var(--color-line)] py-1"><span>{i.name}</span><b className={i.stock < 5 ? 'text-red-700' : ''}>{i.stock} {i.unit}</b></li>)}</ul>
      <form onSubmit={submit} className="flex flex-wrap gap-2">
        <select name="code" className={field} aria-label="Thao tác"><option value="">Nhập kho</option>{done.map((c) => <option key={c} value={c}>Dùng cho ca {c}</option>)}</select>
        <select name="id" className={field} aria-label="Dụng cụ">{items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</select>
        <input name="qty" type="number" min="1" max="10000" defaultValue={1} required className={`${field} w-24`} aria-label="Số lượng" />
        <button className={btn}>Ghi</button>
      </form>
      {note && <p role="status" className="mt-2">{note}</p>}
    </section>
  );
}
