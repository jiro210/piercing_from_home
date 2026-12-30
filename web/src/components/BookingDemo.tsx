import { ShopByHole } from './Extras';
import { Inventory } from './Inventory';
import { Reviews } from './community';
import { useState, type FormEvent } from 'react';
import { DEMO_CATALOG } from '../data/demoCatalog';
import { DepositDemo } from './DepositDemo';
import { ManageDemo } from './ManageDemo';
import { SERVICE_IDS, useOnline } from './online';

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
  ['Trên dái tai (Upper Lobe)', 250000, '6–8 tuần', -1, -1],
  ['Forward Helix', 350000, '6–12 tháng', -1, -1],
  ['Industrial', 450000, '6–12 tháng', -1, -1],
  ['Septum', 400000, '6–8 tuần', -1, -1],
  ['Môi', 350000, '6–8 tuần', -1, -1],
  ['Chân mày', 350000, '6–8 tuần', -1, -1],
  ['Rốn', 400000, '6–12 tháng', -1, -1],
  ['Lưỡi', 400000, '4–8 tuần', -1, -1],
];
const AREAS: [string, number][] = [['Quận 1, 3, Phú Nhuận', 50000], ['Bình Thạnh, Tân Bình, Quận 10', 70000], ['Khu vực khác', 100000]];
const HEALTH = ['Dị ứng kim loại, latex hoặc thuốc tê', 'Rối loạn đông máu', 'Tiểu đường', 'Đang mang thai', 'Đang dùng thuốc'];
const check = 'flex min-h-[44px] items-center gap-3';
const box = 'size-5 shrink-0 accent-[#18181b]';
const plain = (v: string) => v.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
const field = 'min-h-[44px] w-full rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm';
const card = 'rounded-2xl border border-[var(--color-line)] bg-white p-4 sm:p-6';
const title = 'font-display text-2xl font-semibold';

export function BookingDemo() {
  const [spot, setSpot] = useState(0);
  const [area, setArea] = useState(0);
  const [done, setDone] = useState('');
  const [busy, setBusy] = useState(false);
  const online = useOnline();
  const [tone, setTone] = useState('#ffffff');
  const [dots, setDots] = useState(true);
  const [q, setQ] = useState('');
  const [minor, setMinor] = useState(false);
  const [flags, setFlags] = useState<string[]>([]);
  const [name, price, heal, , , img] = SPOTS[spot];
  const total = price + AREAS[area][1];
  const deposit = Math.ceil((total * 30) / 100 / 1000) * 1000;
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '');
    const health = minor ? [...flags, ('Dưới 18, giám hộ: ' + get('guardian')).slice(0, 80)] : flags;
    setBusy(true);
    setDone(await online.send({ serviceId: SERVICE_IDS[spot], zoneId: area + 1, name: get('name'), phone: get('phone'), address: get('address'), start: get('date') + 'T' + get('time') + ':00+07:00', health, consent: true }));
    setBusy(false);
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
          <svg viewBox="0 0 180 260" className="mx-auto w-44 rounded-xl" style={{ background: tone }} aria-hidden="true">
            <path d="M160 60C140 0 30-5 20 110C15 190 60 215 80 245C100 275 150 250 135 215M135 72C120 30 45 30 42 110C42 150 55 170 68 185M125 105C85 75 65 130 80 165C90 185 120 165 130 195" fill="none" stroke="#8c6d46" strokeWidth="2" />
            {SPOTS.map((s, i) => s[3] >= 0 && (dots || i === spot) && (
              <circle key={s[0]} cx={s[3]} cy={s[4]} r={i === spot ? 11 : 8} fill={i === spot ? '#18181b' : '#d6c7b2'} className="cursor-pointer" onClick={() => pick(i)} />
            ))}
          </svg>
          <div className="flex flex-wrap content-start gap-2">
            <div className="flex w-full items-center gap-2 text-sm">Tông da
              {['#f7dcc4', '#e0ac85', '#a9714b'].map((c) => <button type="button" key={c} aria-label={'Tông da ' + c} aria-pressed={tone === c} onClick={() => setTone(c)} className={`size-11 rounded-full border-2 ${tone === c ? 'border-[#18181b]' : 'border-white'}`} style={{ background: c }} />)}
              <button type="button" className="ml-auto min-h-[44px] underline" onClick={() => setDots(!dots)}>{dots ? 'Ẩn các điểm khác' : 'Hiện tất cả điểm'}</button>
            </div>
            <input className={field} placeholder="Tìm vị trí: helix, rốn, môi…" aria-label="Tìm vị trí" value={q} onChange={(e) => setQ(e.target.value)} />
            {SPOTS.map((s, i) => plain(s[0]).includes(plain(q)) && (
              <button type="button" key={s[0]} aria-pressed={i === spot} onClick={() => pick(i)} className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold ${i === spot ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[var(--color-line)]'}`}>{s[0]}</button>
            ))}
          </div>
          <div className="rounded-xl bg-[var(--color-bronze-soft)] p-4 text-sm">
            {img && <img src={img} alt={name} className="mb-3 h-36 w-full rounded-lg object-cover" />}
            <p className="font-display text-xl font-semibold">{name}</p>
            <p className="font-bold text-[var(--color-bronze)]">{vnd(price)}</p>
            <p className="text-stone-600">Thời gian lành khoảng {heal}</p>
            <ShopByHole spot={name} />
          </div>
        </div>
      </section>
      <section className={card} aria-labelledby="booking-demo-heading">
        <h2 id="booking-demo-heading" className={title}>Đặt lịch tại nhà</h2>
        <p className="mt-1 text-sm text-stone-600">Đang chạy thử: tiệm chưa nhận lịch thật, thanh toán cọc chưa mở. Vui lòng nhập dữ liệu giả.</p>
        <form onSubmit={submit} onChange={() => { setDone(''); }} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input required maxLength={80} name="name" className={field} placeholder="Họ tên" aria-label="Họ tên" />
          <input required name="phone" className={field} type="tel" pattern="0[0-9]{9}" placeholder="Số điện thoại" aria-label="Số điện thoại" />
          <select className={field} aria-label="Khu vực" value={area} onChange={(e) => setArea(Number(e.target.value))}>
            {AREAS.map((a, i) => <option key={a[0]} value={i}>{a[0]} (+{vnd(a[1])})</option>)}
          </select>
          <input required name="address" maxLength={200} className={field} placeholder="Địa chỉ" aria-label="Địa chỉ" />
          <input required name="date" className={field} type="date" min={today()} aria-label="Ngày hẹn" />
          <select name="time" className={field} aria-label="Giờ hẹn">{['09:00', '11:00', '14:00', '16:00', '18:00'].map((t) => <option key={t}>{t}</option>)}</select>
          <fieldset className="text-sm sm:col-span-2">
            <legend className="font-semibold">Khai báo an toàn (chọn nếu có)</legend>
            {HEALTH.map((h) => <label key={h} className={check}><input type="checkbox" className={box} checked={flags.includes(h)} onChange={(e) => setFlags(e.target.checked ? [...flags, h] : flags.filter((x) => x !== h))} />{h}</label>)}
            {flags.length > 0 && <p className="text-[var(--color-bronze)]">Chủ tiệm sẽ xem các mục này trước ca xỏ.</p>}
            <div role="radiogroup" aria-label="Độ tuổi" className="flex flex-wrap gap-x-6">
              <label className={check}><input required type="radio" name="age" className={box} onChange={() => setMinor(false)} />Đủ 18 tuổi</label>
              <label className={check}><input type="radio" name="age" className={box} onChange={() => setMinor(true)} />Dưới 18 tuổi</label>
            </div>
            {minor && <div className="rounded-xl bg-[var(--color-bronze-soft)] p-3"><input required name="guardian" className={field} placeholder="Họ tên người giám hộ" aria-label="Họ tên người giám hộ" /><label className={check}><input required type="checkbox" className={box} />Người giám hộ đồng ý và có mặt khi xỏ</label></div>}
            <label className={check}><input required type="checkbox" className={box} />Tôi đồng ý cho dùng thông tin này để sắp lịch</label>
          </fieldset>
          <p className="text-sm text-stone-600 sm:col-span-2">Hủy trước giờ hẹn từ 24 giờ: hoàn đủ cọc. Dưới 24 giờ: chủ tiệm xem xét. Tiệm hủy: hoàn đủ cọc.</p>
          <p className="text-sm sm:col-span-2">{name} {vnd(price)} + đi lại {vnd(AREAS[area][1])} = <b>{vnd(total)}</b>. Cọc 30%: <b>{vnd(deposit)}</b></p>
          {online.error && <p role="alert" className="text-sm font-semibold text-red-700 sm:col-span-2">{online.error}</p>}
          {!online.signedIn && <div className="sm:col-span-2"><p className="mb-2 text-sm">Đăng nhập Google để đặt lịch.</p><div ref={online.box} /></div>}
          <button type="submit" disabled={!online.signedIn || busy} className="min-h-[48px] rounded-full bg-[#18181b] text-sm font-semibold text-white disabled:opacity-40 sm:col-span-2">Tiếp tục đến thanh toán cọc</button>
        </form>
      </section>
      {done && <DepositDemo key={done} code={done} amount={deposit} onClaim={() => online.claim(done)} />}
      <ManageDemo list={online.list} patch={online.patch} isAdmin={online.admin} />
      {online.admin && <Inventory done={online.list.filter((b) => b.status === 'COMPLETED').map((b) => b.code)} />}
      <Reviews signedIn={online.signedIn} admin={online.admin} />
    </div>
  );
}
