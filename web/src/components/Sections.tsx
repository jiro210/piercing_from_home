import { useEffect } from 'react';

export const PATHS: Record<string, string> = { home: '/', booking: '/dat-lich', set: '/phoi-tai', gallery: '/anh-khach', info: '/kien-thuc', checkout: '/thanh-toan', messages: '/nhan-tin', profile: '/ca-nhan' };
export const tabFromPath = <T extends string>() => (Object.keys(PATHS).find((k) => PATHS[k] === location.pathname) ?? 'home') as T;
export function useRoute<T extends string>(tab: T, setTab: (t: T) => void) {
  useEffect(() => { if (PATHS[tab] !== location.pathname) { history.pushState(null, '', PATHS[tab]); scrollTo(0, 0); } }, [tab]);
  useEffect(() => { const back = () => setTab(tabFromPath<T>()); addEventListener('popstate', back); return () => removeEventListener('popstate', back); }, [setTab]);
}

const card = 'rounded-2xl border border-[var(--color-line)] bg-white p-4';
const h2 = 'font-display text-2xl font-semibold';

export function Trust() {
  return (
    <ul className="my-4 grid grid-cols-2 gap-2 md:grid-cols-4">
      {[['Kim dùng 1 lần', 'Mở trước mặt bạn'], ['Xỏ tại nhà', 'Theo giờ bạn chọn'], ['Cọc 30%', 'Hiện rõ trước khi đặt'], ['Hủy trước 24 giờ', 'Hoàn đủ cọc']].map(([t, s]) => (
        <li key={t} className={card}><b className="block text-sm">{t}</b><span className="text-xs text-stone-600">{s}</span></li>
      ))}
    </ul>
  );
}

export function HomeSections() {
  return (
    <div className="mt-10 space-y-8">
      <section>
        <h2 className={h2}>Quy trình vô trùng tại nhà</h2>
        <ol className="mt-3 grid gap-2 md:grid-cols-4">
          {['Tư vấn vị trí và chọn khuyên', 'Sát khuẩn, đánh dấu để bạn duyệt', 'Xỏ bằng kim vô trùng dùng một lần', 'Hướng dẫn chăm sóc và hẹn kiểm tra'].map((s, i) => (
            <li key={s} className={card}><span className="font-display text-3xl text-[var(--color-bronze)]">{i + 1}</span><p className="text-sm">{s}</p></li>
          ))}
        </ol>
        <p className="mt-3 rounded-2xl bg-[var(--color-bronze-soft)] p-4 text-sm"><b>Bạn chuẩn bị:</b> một góc đủ sáng, một chiếc ghế, mặt bàn sạch; ăn nhẹ trước giờ hẹn; buộc gọn tóc.</p>
      </section>
      <section>
        <h2 className={h2}>Chọn chất liệu cho lỗ mới</h2>
        <div className="mt-3 grid gap-2 md:grid-cols-3">
          {[['Titanium ASTM F136', 'Chuẩn cấy ghép, nhẹ, thường được chọn cho lỗ mới.'], ['Thép 316L', 'Bền; có chứa niken nên người dễ dị ứng cần cân nhắc.'], ['Nhựa sinh học', 'Mềm, linh hoạt; hỏi thợ trước khi dùng cho lỗ mới.']].map(([t, s]) => (
            <div key={t} className={card}><b className="text-sm">{t}</b><p className="text-sm text-stone-600">{s}</p></div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 grid gap-3 border-t border-[var(--color-line)] py-6 text-sm md:grid-cols-3">
      <div><b className="font-display text-xl">Piercing From Home</b><p className="text-stone-600">Xỏ khuyên tại nhà ở TP. Hồ Chí Minh.</p></div>
      <p>Khung giờ hẹn: 09:00–18:00<br />Khu vực: Quận 1, 3, Phú Nhuận, Bình Thạnh, Tân Bình, Quận 10 và lân cận</p>
      <p><a className="underline" href="/nhan-tin">Nhắn tin cho tiệm</a><br /><a className="underline" href="/kien-thuc">Cọc, hủy lịch và quyền riêng tư</a></p>
    </footer>
  );
}
