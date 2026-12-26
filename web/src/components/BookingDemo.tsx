import { useState, type FormEvent } from 'react';
import { DEMO_CATALOG } from '../data/demoCatalog';

const find = (id: string) => DEMO_CATALOG.find((i) => i.id === id);
const nose = DEMO_CATALOG.find((i) => i.category === 'service' && i.groupId === 'face-nose');
// [tên, giá, thời gian lành, x, y, ảnh]; giá ngoài catalog là giá tạm
const SPOTS: [string, number, string, number, number, string?][] = [
  ['Dái tai (Lobe)', find('svc-lobe-basic')?.priceVnd ?? 250000, '6–8 tuần', 88, 220, find('svc-lobe-basic')?.imageUrl],
  ['Vành tai (Helix)', find('svc-helix')?.priceVnd ?? 320000, '6–12 tháng', 32, 80, find('svc-helix')?.imageUrl],
  ['Lòng tai (Conch)', find('svc-conch')?.priceVnd ?? 350000, '6–12 tháng', 88, 140, find('svc-conch')?.imageUrl],
  ['Flat', 350000, '6–12 tháng', 80, 52], ['Rook', 350000, '6–12 tháng', 108, 90],
  ['Daith', 350000, '6–12 tháng', 112, 126], ['Tragus', 320000, '6–12 tháng', 140, 158],
  ['Cánh mũi (Nostril)', nose?.priceVnd ?? 300000, '4–6 tháng', -1, -1, nose?.imageUrl],
];
const AREAS: [string, number][] = [['Quận 1, 3, Phú Nhuận', 50000], ['Bình Thạnh, Tân Bình, Quận 10', 70000], ['Khu vực khác', 100000]];
const CHECKS = ['Tôi đủ 18 tuổi hoặc có người giám hộ đi cùng', 'Tôi không bị rối loạn đông máu, dị ứng kim loại hay nhiễm trùng tại vị trí xỏ', 'Tôi đồng ý cho dùng thông tin này để sắp lịch'];
const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
const field = 'min-h-[44px] w-full rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm';
const card = 'rounded-2xl border border-[var(--color-line)] bg-white p-4 sm:p-6';
const title = 'font-display text-2xl font-semibold';

export function BookingDemo() {
  const [spot, setSpot] = useState(0);
  const [area, setArea] = useState(0);
  const [done, setDone] = useState('');
  const [name, price, heal, , , img] = SPOTS[spot];
  const total = price + AREAS[area][1];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone('PX' + String(Date.now()).slice(-6));
  };
  const pick = (i: number) => { setSpot(i); setDone(''); };
  return (
    <div className="space-y-4">
      <ol className="grid grid-cols-2 gap-3 border-y border-[var(--color-line)] py-4 text-sm sm:grid-cols-4">
        {['Chọn vị trí', 'Đặt giờ', 'Đặt cọc', 'Xỏ tại nhà'].map((s, i) => (
          <li key={s} className="flex items-center gap-2 font-semibold">
            <span className="font-display text-2xl text-[var(--color-bronze)]">{i + 1}</span>{s}
          </li>
        ))}
      </ol>
      <section className={card} aria-labelledby="spot-heading">
        <h2 id="spot-heading" className={title}>Chọn vị trí xỏ</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-[180px_1fr_1fr]">
          <svg viewBox="0 0 180 260" className="mx-auto w-44" aria-hidden="true">
            <path d="M160 60C140 0 30-5 20 110C15 190 60 215 80 245C100 275 150 250 135 215M135 72C120 30 45 30 42 110C42 150 55 170 68 185M125 105C85 75 65 130 80 165C90 185 120 165 130 195" fill="none" stroke="#8c6d46" strokeWidth="2" />
            {SPOTS.map((s, i) => s[3] >= 0 && (
              <circle key={s[0]} cx={s[3]} cy={s[4]} r={i === spot ? 11 : 8} fill={i === spot ? '#18181b' : '#d6c7b2'} className="cursor-pointer" onClick={() => pick(i)} />
            ))}
          </svg>
          <div className="flex flex-wrap content-start gap-2">
            {SPOTS.map((s, i) => (
              <button type="button" key={s[0]} aria-pressed={i === spot} onClick={() => pick(i)} className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold ${i === spot ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[var(--color-line)]'}`}>{s[0]}</button>
            ))}
          </div>
          <div className="rounded-xl bg-[var(--color-bronze-soft)] p-4 text-sm">
            {img && <img src={img} alt={name} className="mb-3 h-36 w-full rounded-lg object-cover" />}
            <p className="font-display text-xl font-semibold">{name}</p>
            <p className="font-bold text-[var(--color-bronze)]">{vnd(price)}</p>
            <p className="text-stone-600">Thời gian lành khoảng {heal}</p>
          </div>
        </div>
      </section>
      <section className={card} aria-labelledby="booking-demo-heading">
        <h2 id="booking-demo-heading" className={title}>Đặt lịch tại nhà</h2>
        <p className="mt-1 text-sm text-stone-600">Dữ liệu mẫu · Giá, phí và cọc chỉ để xem thử.</p>
        <form onSubmit={submit} onChange={() => setDone('')} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input required className={field} placeholder="Họ tên" aria-label="Họ tên" />
          <input required className={field} type="tel" pattern="0[0-9]{9}" placeholder="Số điện thoại" aria-label="Số điện thoại" />
          <select className={field} aria-label="Khu vực" value={area} onChange={(e) => setArea(Number(e.target.value))}>
            {AREAS.map((a, i) => <option key={a[0]} value={i}>{a[0]} (+{vnd(a[1])})</option>)}
          </select>
          <input required className={field} placeholder="Địa chỉ" aria-label="Địa chỉ" />
          <input required className={field} type="date" min={today()} aria-label="Ngày hẹn" />
          <select className={field} aria-label="Giờ hẹn">{['09:00', '11:00', '14:00', '16:00', '18:00'].map((t) => <option key={t}>{t}</option>)}</select>
          <fieldset className="text-sm sm:col-span-2">
            <legend className="font-semibold">Khai báo an toàn</legend>
            {CHECKS.map((c) => <label key={c} className="flex min-h-[44px] items-center gap-3"><input required type="checkbox" className="size-5 shrink-0 accent-[#18181b]" />{c}</label>)}
          </fieldset>
          <p className="text-sm sm:col-span-2">{name} {vnd(price)} + đi lại {vnd(AREAS[area][1])} = <b>{vnd(total)}</b>. Cọc 30%: <b>{vnd(Math.round(total * 0.3))}</b></p>
          <button type="submit" className="min-h-[48px] rounded-full bg-[#18181b] text-sm font-semibold text-white sm:col-span-2">Xem phiếu đặt lịch</button>
          <p role="status" className="text-sm sm:col-span-2">{done && `Mã mẫu ${done}. Bản demo: chưa gửi lịch, chưa giữ chỗ và chưa thu cọc.`}</p>
        </form>
      </section>
    </div>
  );
}
