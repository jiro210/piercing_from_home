import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { authFetch, useOnline } from './online';

type Msg = { id: number; user_id: string; email: string; from_admin: number; text: string };
type Review = { id: number; name: string; rating: number; text: string; status: string };
const field = 'min-h-[44px] w-full rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm';
const btn = 'min-h-[44px] rounded-full bg-[#18181b] px-5 text-sm font-semibold text-white';
const card = 'rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm';

export function Chat() {
  const o = useOnline();
  const [items, setItems] = useState<Msg[]>([]);
  const [to, setTo] = useState('');
  const [error, setError] = useState('');
  const load = useCallback(() => { authFetch('/messages').then((d) => setItems(d.items)).catch(() => setError('Chưa tải được tin nhắn.')); }, []);
  useEffect(() => {
    if (!o.signedIn) return;
    load();
    const id = setInterval(load, 10000);
    return () => clearInterval(id);
  }, [o.signedIn, load]);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setError('');
    authFetch('/messages', { text: String(new FormData(form).get('text')), to: to || undefined }).then(() => { form.reset(); load(); }).catch(() => setError('Chưa gửi được, hãy thử lại.'));
  };
  return (
    <section className={card} aria-label="Nhắn tin với tiệm">
      <h2 className="font-display text-2xl font-semibold">Nhắn tin với tiệm</h2>
      {!o.signedIn ? <><p className="my-2">Đăng nhập Google để nhắn tin.</p><div ref={o.box} /></> : (
        <>
          <div className="my-3 max-h-80 space-y-2 overflow-y-auto">
            {!items.length && <p className="text-stone-600">Chưa có tin nhắn.</p>}
            {items.map((m) => (
              <button type="button" key={m.id} onClick={() => o.admin && setTo(m.user_id)} className={`block w-fit max-w-[85%] rounded-2xl px-3 py-2 text-left ${!!m.from_admin === o.admin ? 'ml-auto bg-[#18181b] text-white' : 'bg-[var(--color-bronze-soft)]'}`}>
                {o.admin && <span className="block text-xs opacity-70">{m.email}</span>}{m.text}
              </button>
            ))}
          </div>
          {o.admin && <p className="mb-2 text-stone-600">{to ? 'Đang trả lời ' + items.find((m) => m.user_id === to)?.email : 'Bấm vào một tin nhắn để trả lời.'}</p>}
          <form onSubmit={send} className="flex gap-2"><input required maxLength={500} name="text" className={field} placeholder="Nhập tin nhắn" aria-label="Tin nhắn" /><button className={btn} disabled={o.admin && !to}>Gửi</button></form>
        </>
      )}
      {error && <p role="alert" className="text-red-700">{error}</p>}
    </section>
  );
}

export function Reviews({ signedIn, admin }: { signedIn: boolean; admin: boolean }) {
  const [items, setItems] = useState<Review[]>([]);
  const [note, setNote] = useState('');
  const load = useCallback(() => { authFetch('/feedback').then((d) => setItems(d.items)).catch(() => {}); }, []);
  useEffect(load, [load, signedIn]);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    authFetch('/feedback', { name: d.get('name'), rating: Number(d.get('rating')), text: d.get('text') }).then(() => { form.reset(); setNote('Đã gửi, đánh giá sẽ hiện sau khi tiệm duyệt.'); load(); }).catch(() => setNote('Chưa gửi được.'));
  };
  const moderate = (id: number, status: string) => { authFetch(`/feedback/${id}`, { status }).then(load).catch(() => setNote('Chưa cập nhật được.')); };
  return (
    <section className={card} aria-label="Đánh giá của khách">
      <h2 className="font-display text-2xl font-semibold">Đánh giá của khách</h2>
      {!items.length && <p className="my-2 text-stone-600">Chưa có đánh giá nào.</p>}
      {items.map((r) => (
        <article key={r.id} className="my-2 border-b border-[var(--color-line)] pb-2">
          <p><b>{r.name}</b> <span className="text-[var(--color-bronze)]">{'★'.repeat(r.rating)}</span></p>
          <p>{r.text}</p>
          {admin && <p className="mt-1 flex gap-3">{r.status === 'PENDING' && <button type="button" className="underline" onClick={() => moderate(r.id, 'APPROVED')}>Duyệt</button>}<button type="button" className="underline" onClick={() => moderate(r.id, 'HIDDEN')}>Ẩn</button></p>}
        </article>
      ))}
      {signedIn ? (
        <form onSubmit={send} className="mt-3 grid gap-2">
          <input required maxLength={60} name="name" className={field} placeholder="Tên hiển thị" aria-label="Tên hiển thị" />
          <select name="rating" className={field} aria-label="Số sao">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} sao</option>)}</select>
          <input required maxLength={500} name="text" className={field} placeholder="Cảm nhận của bạn" aria-label="Cảm nhận" />
          <button className={btn}>Gửi đánh giá</button>
        </form>
      ) : <p className="mt-2 text-stone-600">Đăng nhập Google để gửi đánh giá.</p>}
      {note && <p role="status">{note}</p>}
    </section>
  );
}
