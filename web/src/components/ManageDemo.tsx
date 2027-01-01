import { useState } from 'react';

export type Status = 'AWAITING_DEPOSIT' | 'DEPOSIT_PAID' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED' | 'NEEDS_ADMIN_REVIEW';
export type Booking = { code: string; name: string; phone: string; service: string; start: string; total: number; deposit: number; holdUntil: number; status: Status; flags: string[]; address?: string; note?: string; actual?: number };

const KEY = 'pfh-demo-bookings';
const LABEL: Record<Status, string> = { AWAITING_DEPOSIT: 'Chờ cọc', DEPOSIT_PAID: 'Đã nhận cọc', CONFIRMED: 'Đã xác nhận', COMPLETED: 'Hoàn tất', CANCELLED: 'Đã hủy', EXPIRED: 'Hết hạn', NEEDS_ADMIN_REVIEW: 'Chờ chủ tiệm xem xét' };
const ACTIVE: Status[] = ['AWAITING_DEPOSIT', 'DEPOSIT_PAID', 'CONFIRMED', 'NEEDS_ADMIN_REVIEW'];
export const isActive = (b: Booking) => ACTIVE.includes(b.status) && !(b.status === 'AWAITING_DEPOSIT' && Date.now() > b.holdUntil);

export function useBookings() {
  const [list, setList] = useState<Booking[]>(() => {
    try {
      const saved: Booking[] = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      return saved.map((b) => (b.status === 'AWAITING_DEPOSIT' && Date.now() > b.holdUntil ? { ...b, status: 'EXPIRED' } : b));
    } catch { return []; }
  });
  const save = (next: (l: Booking[]) => Booking[]) => setList((old) => {
    const value = next(old);
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* chế độ riêng tư */ }
    return value;
  });
  const patch = (code: string, p: Partial<Booking>) => save((l) => l.map((b) => (b.code === code ? { ...b, ...p } : b)));
  return { list, add: (b: Booking) => save((l) => [b, ...l]), patch };
}

const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
const btn = 'min-h-[44px] rounded-full border border-[var(--color-line)] px-4 text-sm font-semibold';

export function ManageDemo({ list, patch, isAdmin }: { list: Booking[]; patch: (code: string, p: Partial<Booking>) => void; isAdmin: boolean }) {
  const [admin, setAdmin] = useState(false);
  const cancel = (b: Booking) => {
    const early = new Date(b.start).getTime() - Date.now() >= 24 * 3600 * 1000;
    if (b.status === 'AWAITING_DEPOSIT') patch(b.code, { status: 'CANCELLED' });
    else if (admin || early) patch(b.code, { status: 'CANCELLED', note: `Cần hoàn cọc thủ công ${vnd(b.deposit)}` });
    else patch(b.code, { status: 'NEEDS_ADMIN_REVIEW', note: 'Khách hủy dưới 24 giờ' });
  };
  return (
    <section aria-label="Quản lý lịch" className="rounded-2xl border border-[var(--color-line)] bg-white p-4 sm:p-6">
      <div className="flex gap-2">
        {['Lịch của tôi', ...(isAdmin ? ['Chủ tiệm'] : [])].map((t, i) => (
          <button key={t} type="button" aria-pressed={admin === !!i} onClick={() => setAdmin(!!i)} className={`${btn} ${admin === !!i ? 'bg-[#18181b] text-white' : ''}`}>{t}</button>
        ))}
      </div>
      {!list.length && <p className="mt-3 text-sm text-stone-600">Chưa có lịch nào. Đặt thử một lịch ở form phía trên.</p>}
      {list.map((b) => (
        <article key={b.code} className="mt-3 border-t border-[var(--color-line)] pt-3 text-sm">
          <p><b>{b.code}</b> · {LABEL[b.status]}</p>
          <p>{b.service} · {new Date(b.start).toLocaleString('vi-VN')}</p>
          <p>Tạm tính {vnd(b.total)} · Cọc {vnd(b.deposit)}{b.actual !== undefined && ` · Thực thu ${vnd(b.actual)}`}</p>
          {admin && <p>{b.name} · {b.phone}{b.flags.length > 0 && <b className="text-[var(--color-bronze)]"> · Lưu ý: {b.flags.join(', ')}</b>}</p>}
          {admin && b.address && <p><a className="underline" target="_blank" rel="noopener" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.address.split(' @')[1] ?? b.address)}>{b.address}</a></p>}
          {b.note && <p className="text-stone-600">{b.note}</p>}
          <div className="mt-2 flex flex-wrap gap-2">
            {admin && (b.status === 'NEEDS_ADMIN_REVIEW' || b.status === 'AWAITING_DEPOSIT') && <button type="button" className={btn} onClick={() => patch(b.code, { status: 'DEPOSIT_PAID' })}>Đã nhận cọc</button>}
            {admin && b.status === 'DEPOSIT_PAID' && <button type="button" className={btn} onClick={() => patch(b.code, { status: 'CONFIRMED' })}>Xác nhận lịch</button>}
            {admin && b.status === 'CONFIRMED' && (
              <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); patch(b.code, { status: 'COMPLETED', actual: Number(new FormData(e.currentTarget).get('actual')) }); }}>
                <input name="actual" type="number" min="0" step="1000" defaultValue={b.total} required aria-label="Tiền thực thu" className="min-h-[44px] w-36 rounded-xl border border-[var(--color-line)] px-3" />
                <button type="submit" className={btn}>Chốt ca</button>
              </form>
            )}
            {isActive(b) && <button type="button" className={btn} onClick={() => cancel(b)}>Hủy lịch</button>}
          </div>
        </article>
      ))}
    </section>
  );
}
