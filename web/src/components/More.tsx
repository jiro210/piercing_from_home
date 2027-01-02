import { useEffect, useState } from 'react';

const count = () => { try { return (JSON.parse(localStorage.getItem('pfh-fav') ?? '[]') as string[]).length; } catch { return 0; } };
const go = (label: string) => setTimeout(() => document.querySelector(label)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);

export function HeaderExtras(_: { onHome: () => void; onBook: () => void }) {
  const [n, setN] = useState(count);
  useEffect(() => { const f = () => setN(count()); addEventListener('pfh-fav', f); return () => removeEventListener('pfh-fav', f); }, []);
  return (
    <div className="hidden items-center gap-4 lg:flex">
      <button type="button" className="min-h-[44px] text-[13px]" aria-label={'Mẫu đã lưu: ' + n} onClick={() => { history.pushState(null, '', '/phoi-tai'); dispatchEvent(new PopStateEvent('popstate')); go('[aria-label="Bộ phối của bạn"]'); }}>♡ {n}</button>
    </div>
  );
}

const QA: [string, string][] = [
  ['Xỏ có đau không?', 'Mỗi người cảm nhận khác nhau. Sụn tai thường ê lâu hơn dái tai.'],
  ['Bao lâu thì lành?', 'Dái tai khoảng 6–8 tuần, sụn tai 6–12 tháng.'],
  ['Xỏ tại nhà cần chuẩn bị gì?', 'Một góc đủ sáng, một chiếc ghế, mặt bàn sạch. Ăn nhẹ trước giờ hẹn.'],
  ['Kim có dùng lại không?', 'Không. Mỗi kim vô trùng chỉ dùng một lần.'],
  ['Cọc và hủy lịch thế nào?', 'Cọc 30%. Hủy trước giờ hẹn từ 24 giờ được hoàn đủ cọc.'],
  ['Khi nào cần đi khám?', 'Khi sưng đỏ lan rộng, đau tăng, chảy mủ hoặc sốt. Đừng tự tháo khuyên.'],
];

export function Faq() {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold">Câu hỏi thường gặp</h2>
      <div className="mt-3 grid gap-2 md:grid-cols-2 md:items-start">
        {QA.map(([q, a]) => (
          <details key={q} className="faq rounded-2xl border border-[var(--color-line)] bg-white px-4 text-sm">
            <summary className="flex min-h-[48px] cursor-pointer items-center justify-between gap-3 font-semibold">{q}</summary>
            <p className="pb-4 text-stone-600">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Avatar() {
  const read = () => { try { const t = sessionStorage.getItem('pfh-token'); return t ? String(JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email)[0].toUpperCase() : ''; } catch { return ''; } };
  const [who, setWho] = useState(read);
  useEffect(() => { const f = () => setWho(read()); addEventListener('pfh:auth', f); return () => removeEventListener('pfh:auth', f); }, []);
  return (
    <button type="button" aria-label="Tài khoản" className="avatar" onClick={() => { history.pushState(null, '', '/ca-nhan'); dispatchEvent(new PopStateEvent('popstate')); }}>
      {who || <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.500 2 8 6" /></svg>}
    </button>
  );
}
