import { useState, type FormEvent } from 'react';
import { DEMO_CATALOG } from '../data/demoCatalog';
import { SPOTS } from './BookingDemo';
import { API, SERVICE_IDS, authFetch } from './online';

// lấy giá thật từ máy chủ; lỗi hoặc chậm thì giữ giá có sẵn
export async function syncPrices() {
  try {
    const { services } = await (await fetch(API + '/catalog', { signal: AbortSignal.timeout(1500) })).json();
    for (const s of services as { id: string; price: number }[]) {
      DEMO_CATALOG.filter((i) => i.id === s.id).forEach((i) => { i.priceVnd = s.price; });
      const k = SERVICE_IDS.indexOf(s.id);
      if (k >= 0 && SPOTS[k]) SPOTS[k][1] = s.price;
    }
  } catch { /* giữ giá có sẵn */ }
}

export function PriceEditor() {
  const [note, setNote] = useState('');
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    authFetch('/admin/service', { id: d.get('id'), price: Number(d.get('price')) })
      .then(syncPrices).then(() => setNote('Đã lưu giá. Khách tải lại trang sẽ thấy giá mới.'))
      .catch(() => setNote('Chưa lưu được giá.'));
  };
  return (
    <section aria-label="Sửa giá" className="rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
      <h2 className="font-display text-2xl font-semibold">Sửa giá dịch vụ</h2>
      <form onSubmit={submit} className="mt-2 flex flex-wrap gap-2">
        <select name="id" aria-label="Dịch vụ" className="min-h-[44px] rounded-xl border border-[var(--color-line)] px-3">
          {SERVICE_IDS.map((id, i) => <option key={id} value={id}>{SPOTS[i]?.[0]} · {SPOTS[i]?.[1].toLocaleString('vi-VN')}đ</option>)}
        </select>
        <input required name="price" type="number" min="0" step="1000" placeholder="Giá mới (đ)" aria-label="Giá mới" className="min-h-[44px] w-40 rounded-xl border border-[var(--color-line)] px-3" />
        <button className="min-h-[44px] rounded-full bg-[#18181b] px-5 font-semibold text-white">Lưu</button>
      </form>
      {note && <p role="status" className="mt-2">{note}</p>}
    </section>
  );
}
