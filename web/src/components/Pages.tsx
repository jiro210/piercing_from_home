import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { API, authHeader, useOnline } from './online';

type Post = { id: number; key: string; caption: string };
const card = 'rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm';
const btn = 'min-h-[44px] rounded-full bg-[#18181b] px-5 text-sm font-semibold text-white';

// thu nhỏ và ghi lại ảnh thành JPEG trước khi gửi
async function shrink(file: File): Promise<Blob> {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1400 / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no()), 'image/jpeg', 0.82));
}

export function Gallery({ onBook }: { onBook: () => void }) {
  const o = useOnline();
  const [items, setItems] = useState<Post[]>([]);
  const [note, setNote] = useState('');
  const load = useCallback(() => { fetch(API + '/posts').then((r) => r.json()).then((d) => setItems(d.items ?? [])).catch(() => setNote('Chưa tải được ảnh.')); }, []);
  useEffect(load, [load]);
  const upload = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      data.set('file', await shrink(data.get('file') as File), 'photo.jpg');
      const r = await fetch(API + '/posts', { method: 'POST', headers: authHeader(), body: data });
      if (!r.ok) throw new Error();
      form.reset(); setNote('Đã đăng ảnh.'); load();
    } catch { setNote('Chưa đăng được ảnh.'); }
  };
  const remove = (id: number) => { fetch(`${API}/posts/${id}/delete`, { method: 'POST', headers: authHeader() }).then(load).catch(() => setNote('Chưa xóa được.')); };
  return (
    <section className={card}>
      <h2 className="font-display text-2xl font-semibold">Ảnh khách của tiệm</h2>
      {!items.length && <p className="my-2 text-stone-600">Chưa có ảnh. Tiệm chỉ đăng ảnh khi khách đồng ý.</p>}
      <div className="my-3 grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-xl border border-[var(--color-line)]">
            <img loading="lazy" src={`${API}/img/${p.key}`} alt={p.caption || 'Ảnh khách xỏ khuyên'} className="aspect-square w-full object-cover" />
            <p className="p-2">{p.caption}</p>
            {o.admin && <button type="button" className="p-2 underline" onClick={() => remove(p.id)}>Xóa</button>}
          </article>
        ))}
      </div>
      <button type="button" className={btn} onClick={onBook}>Đặt lịch ngay</button>
      {o.admin && (
        <form onSubmit={upload} className="mt-4 grid gap-2">
          <input required type="file" name="file" accept="image/*" aria-label="Chọn ảnh" />
          <input name="caption" maxLength={120} placeholder="Chú thích" aria-label="Chú thích" className="min-h-[44px] rounded-xl border border-[var(--color-line)] px-3" />
          <label className="flex items-center gap-2"><input required type="checkbox" name="consent" value="yes" />Khách đã đồng ý cho đăng ảnh này</label>
          <button className={btn}>Đăng ảnh</button>
        </form>
      )}
      {note && <p role="status" className="mt-2">{note}</p>}
    </section>
  );
}

const INFO: [string, string[]][] = [
  ['Xỏ tại nhà có an toàn không?', ['An toàn phụ thuộc vào kim vô trùng dùng một lần, tay và bề mặt sạch, và việc chăm sóc sau xỏ.', 'Nốt sưng quanh lỗ (bump): giữ sạch, tránh va chạm; không tự nặn. Kéo dài hoặc đau thì đi khám.', 'Hạ cỡ thân khuyên khi hết sưng, nhắn tiệm để được kiểm tra trước.']],
  ['Chăm sóc sau khi xỏ', ['Rửa bằng nước muối sinh lý ngày 2 lần.', 'Không xoay khuyên, không chạm bằng tay bẩn, tránh ngâm hồ bơi.', 'Sưng đỏ lan rộng, đau tăng, chảy mủ hoặc sốt: đi khám ngay, đừng tự tháo khuyên.']],
  ['Câu hỏi thường gặp', ['Kim xỏ vô trùng, dùng một lần.', 'Dái tai lành sau khoảng 6–8 tuần, sụn tai 6–12 tháng.', 'Dưới 18 tuổi cần người giám hộ đồng ý.']],
  ['Cọc và hủy lịch', ['Cọc 30%, làm tròn lên 1.000đ.', 'Hủy trước giờ hẹn từ 24 giờ: hoàn đủ cọc. Dưới 24 giờ: tiệm xem xét.', 'Tiệm hủy: hoàn đủ cọc.']],
  ['Quyền riêng tư', ['Tiệm lưu tên, số điện thoại, địa chỉ, email Google, lịch hẹn, khai báo sức khỏe và tin nhắn để phục vụ lịch xỏ.', 'Chỉ chủ tiệm xem được. Ảnh chỉ đăng khi bạn đồng ý và gỡ khi bạn yêu cầu.', 'Muốn xem, sửa hoặc xóa dữ liệu, hãy nhắn tin cho tiệm.']],
];

export function Info() {
  return (
    <div className="space-y-3">
      {INFO.map(([title, lines], i) => (
        <details key={title} open={!i} className={card}>
          <summary className="min-h-[44px] cursor-pointer font-display text-xl font-semibold">{title}</summary>
          <ul className="list-disc space-y-1 pl-5">{lines.map((l) => <li key={l}>{l}</li>)}</ul>
        </details>
      ))}
    </div>
  );
}
