import { useEffect, useRef, useState, type FormEvent } from 'react';
import { API, authFetch } from './online';

export type Geo = { lat: number; lng: number; fee: number };
type L = any; // Leaflet nạp từ CDN
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet';
const btn = 'min-h-[44px] rounded-full border border-[var(--color-line)] px-4 text-sm font-semibold';
const field = 'min-h-[44px] rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm';

export function MapFee({ onPick }: { onPick: (g: Geo | null) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const move = useRef<(lat: number, lng: number) => void>(() => {});
  const [note, setNote] = useState('Bấm vào bản đồ đúng nhà bạn.');
  const [q, setQ] = useState('');
  useEffect(() => {
    let map: L;
    const start = () => {
      const Lf = (window as any).L;
      if (!box.current || map) return;
      map = Lf.map(box.current).setView([10.7769, 106.7009], 12);
      Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
      let pin: L;
      move.current = async (lat, lng) => {
        pin?.remove();
        pin = Lf.circleMarker([lat, lng], { radius: 10, color: '#18181b', fillOpacity: 0.8 }).addTo(map);
        map.setView([lat, lng], 15);
        onPick(null); setNote('Đang tính phí…');
        try {
          const r = await fetch(`${API}/quote?lat=${lat}&lng=${lng}`);
          const d = await r.json();
          if (!r.ok) return setNote(d.error === 'TOO_FAR' ? 'Địa chỉ ngoài vùng phục vụ.' : 'Chưa tính được phí.');
          onPick({ lat, lng, fee: d.fee });
          setNote(d.km === null ? 'Đã chọn vị trí. Tiệm sẽ báo phí đi lại sau.' : `Khoảng ${d.km} km, phí đi lại ${d.fee.toLocaleString('vi-VN')}đ.`);
        } catch { setNote('Chưa tính được phí, hãy thử lại.'); }
      };
      map.on('click', (e: L) => move.current(e.latlng.lat, e.latlng.lng));
    };
    document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: CDN + '.css' }));
    if ((window as any).L) start();
    else document.head.appendChild(Object.assign(document.createElement('script'), { src: CDN + '.js', onload: start }));
    return () => { map?.remove(); map = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const search = async () => {
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=vn&q=' + encodeURIComponent(q)).then((x) => x.json()).catch(() => []);
    if (r[0]) move.current(Number(r[0].lat), Number(r[0].lon)); else setNote('Không tìm thấy, hãy bấm trực tiếp trên bản đồ.');
  };
  return (
    <div className="space-y-2 text-sm">
      <div className="flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); search(); } }} placeholder="Tìm đường, phường, quận" aria-label="Tìm địa chỉ" className={`${field} flex-1`} />
        <button type="button" className={btn} onClick={search}>Tìm</button>
        <button type="button" className={btn} onClick={() => navigator.geolocation?.getCurrentPosition((p) => move.current(p.coords.latitude, p.coords.longitude), () => setNote('Bạn chưa cho phép lấy vị trí.'))}>Vị trí của tôi</button>
      </div>
      <div ref={box} className="relative z-0 aspect-square rounded-xl border border-[var(--color-line)]" />
      <p role="status">{note}</p>
    </div>
  );
}

export function TravelSettings() {
  const [s, setS] = useState<Record<string, number>>({ base: 0, per_km: 5000, free_km: 2, max_km: 30 });
  const [note, setNote] = useState('');
  useEffect(() => { authFetch('/admin/travel').then((d) => d.settings && setS(d.settings)).catch(() => {}); }, []);
  const save = (e: FormEvent) => { e.preventDefault(); authFetch('/admin/travel', s).then(() => setNote('Đã lưu cách tính phí.')).catch(() => setNote('Chưa lưu được, hãy lấy vị trí tiệm trước.')); };
  return (
    <form onSubmit={save} aria-label="Phí đi lại" className="grid gap-2 rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
      <h2 className="font-display text-2xl font-semibold">Phí đi lại theo km</h2>
      <button type="button" className={btn} onClick={() => {
        setNote('Đang lấy vị trí…');
        if (!navigator.geolocation) return setNote('Máy này không hỗ trợ định vị, hãy dán toạ độ bên dưới.');
        navigator.geolocation.getCurrentPosition(
          (p) => { setS((v) => ({ ...v, lat: p.coords.latitude, lng: p.coords.longitude })); setNote('Đã lấy vị trí. Bấm Lưu để áp dụng.'); },
          (err) => setNote(err.code === 1 ? 'Trình duyệt đang chặn vị trí. Bấm biểu tượng ổ khóa cạnh địa chỉ web để cho phép, hoặc dán toạ độ bên dưới.' : 'Không lấy được vị trí, hãy dán toạ độ bên dưới.'),
          { enableHighAccuracy: true, timeout: 10000 });
      }}>Dùng vị trí hiện tại của tôi làm điểm xuất phát</button>
      <input aria-label="Dán toạ độ" placeholder="Hoặc dán toạ độ từ Google Maps: 10.7769, 106.7009" className={field} onChange={(e) => { const [lat, lng] = e.target.value.split(',').map(Number); if (Number.isFinite(lat) && Number.isFinite(lng) && lng) setS((v) => ({ ...v, lat, lng })); }} />
      <p>{s.lat ? `Điểm xuất phát: ${s.lat.toFixed(5)}, ${s.lng.toFixed(5)}` : 'Chưa đặt điểm xuất phát.'}</p>
      {([['base', 'Phí mở đầu (đ)'], ['free_km', 'Số km đã gồm trong phí mở đầu'], ['per_km', 'Mỗi km thêm (đ)'], ['max_km', 'Phục vụ tối đa (km)']] as const).map(([k, label]) => (
        <label key={k} className="flex items-center justify-between gap-2">{label}<input type="number" min="0" required value={s[k]} onChange={(e) => setS({ ...s, [k]: Number(e.target.value) })} className={`${field} w-32`} /></label>
      ))}
      <button className="min-h-[44px] rounded-full bg-[#18181b] font-semibold text-white">Lưu</button>
      {note && <p role="status">{note}</p>}
    </form>
  );
}
