import { useEffect, useRef, useState } from 'react';
import type { Booking } from './ManageDemo';

export const API = 'https://piercing-api.akatsukijiro04.workers.dev';
const CLIENT_ID = '959455903904-r4sbh8pkco5g5p6tbo35b653rq5ui7hr.apps.googleusercontent.com';
// cùng thứ tự với SPOTS trong BookingDemo
export const SERVICE_IDS = ['svc-lobe-basic', 'svc-helix', 'svc-conch', 'svc-flat', 'svc-rook', 'svc-daith', 'svc-tragus', 'svc-nose', 'svc-upper-lobe', 'svc-forward-helix', 'svc-industrial', 'svc-septum', 'svc-lip', 'svc-eyebrow', 'svc-navel', 'svc-tongue'];
const NAMES = ['Dái tai (Lobe)', 'Vành tai (Helix)', 'Lòng tai (Conch)', 'Flat', 'Rook', 'Daith', 'Tragus', 'Cánh mũi (Nostril)', 'Trên dái tai (Upper Lobe)', 'Forward Helix', 'Industrial', 'Septum', 'Môi', 'Chân mày', 'Rốn', 'Lưỡi'];
const MSG: Record<string, string> = { SLOT_TAKEN: 'Giờ này đã có lịch, hãy chọn giờ khác.', BAD_TOKEN: 'Phiên đăng nhập hết hạn, hãy tải lại trang và đăng nhập lại.', TOO_MANY_HOLDS: 'Bạn đang giữ 2 lịch chưa cọc, hãy hủy bớt.', BAD_PHONE: 'Số điện thoại chưa đúng.' };
let saved = (() => { try { return sessionStorage.getItem('pfh-token') ?? ''; } catch { return ''; } })();
const keep = (t: string) => { saved = t; try { sessionStorage.setItem('pfh-token', t); } catch { /* riêng tư */ } dispatchEvent(new Event('pfh:auth')); };

type Row = { code: string; name: string; phone: string; service_id: string; start_at: number; total: number; deposit: number; hold_until: number; status: Booking['status']; health: string; note: string | null; actual: number | null };
type Google = { accounts: { id: { initialize(o: object): void; renderButton(el: HTMLElement, o: object): void } } };

export function useOnline() {
  const [token, setToken] = useState(saved);
  const [list, setList] = useState<Booking[]>([]);
  const [admin, setAdmin] = useState(false);
  const [error, setError] = useState('');
  const box = useRef<HTMLDivElement>(null);

  const call = async (path: string, body?: object) => {
    const res = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { authorization: 'Bearer ' + saved }, body: body && JSON.stringify(body) });
    const data = await res.json();
    if (data.error === 'BAD_TOKEN') keep('');
    if (!res.ok) throw new Error(data.error);
    return data;
  };
  const fail = (e: Error) => setError(MSG[e.message] ?? 'Chưa gửi được, hãy thử lại.');
  const load = async () => {
    const d = await call('/bookings');
    setAdmin(d.admin);
    setList(d.bookings.map((r: Row) => ({ code: r.code, name: r.name, phone: r.phone, service: NAMES[SERVICE_IDS.indexOf(r.service_id)] ?? r.service_id, start: new Date(r.start_at).toISOString(), total: r.total, deposit: r.deposit, holdUntil: r.hold_until, status: r.status, flags: JSON.parse(r.health), address: (r as Row & { address: string }).address, note: r.note ?? undefined, actual: r.actual ?? undefined })));
  };

  useEffect(() => {
    const f = () => { setToken(saved); setError(''); if (saved) load().catch(fail); };
    addEventListener('pfh:auth', f);
    return () => removeEventListener('pfh:auth', f);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (saved) { load().catch(fail); return; }
    const start = () => {
      const google = (window as unknown as { google: Google }).google;
      google.accounts.id.initialize({ client_id: CLIENT_ID, callback: (r: { credential: string }) => { keep(r.credential); dispatchEvent(new Event('pfh:login')); } });
      if (box.current) google.accounts.id.renderButton(box.current, { theme: 'outline', size: 'large', locale: 'vi' });
    };
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = start;
    document.head.appendChild(script);
    return () => script.remove();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const send = async (body: object): Promise<string> => {
    setError('');
    try {
      const made = await call('/bookings', body);
      await load();
      return made.code;
    } catch (e) { fail(e as Error); return ''; }
  };
  const patch = (code: string, p: Partial<Booking>) => {
    setError('');
    const cancel = p.status === 'CANCELLED' || p.status === 'NEEDS_ADMIN_REVIEW';
    call(`/bookings/${code}/${cancel ? 'cancel' : 'status'}`, cancel ? {} : { status: p.status, actual: p.actual }).then(load).catch(fail);
  };
  const claim = (code: string) => { call(`/bookings/${code}/claim`, {}).then(load).catch(fail); };
  return { claim, signedIn: !!token, list, admin, error, box, send, patch };
}

export function LoginBox() {
  const o = useOnline();
  return (
    <div className="my-3 rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
      {o.signedIn ? <p>Bạn đã đăng nhập bằng Google{o.admin ? ' (chủ tiệm)' : ''}. Xem lịch ở trang chủ, mục “Lịch của tôi”.</p> : <><p className="mb-2 font-semibold">Đăng nhập hoặc đăng ký bằng Google</p><div ref={o.box} /></>}
      {o.error && <p role="alert" className="text-red-700">{o.error}</p>}
    </div>
  );
}

export const authFetch = async (path: string, body?: object) => {
  const res = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: saved ? { authorization: 'Bearer ' + saved } : {}, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
};

export const authHeader = (): Record<string, string> => (saved ? { authorization: 'Bearer ' + saved } : {});
