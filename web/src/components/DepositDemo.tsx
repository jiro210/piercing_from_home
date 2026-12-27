import { useEffect, useState } from 'react';

const LABEL = { wait: 'CHỜ QUÉT MÃ', check: 'ĐANG KIỂM TRA BIẾN ĐỘNG SỐ DƯ', ok: 'ĐẶT THÀNH CÔNG', expired: 'HẾT HẠN / CẦN HỖ TRỢ' };
const btn = 'min-h-[44px] rounded-full border border-[var(--color-line)] px-4 text-sm font-semibold';

// Màn hình mô phỏng: chưa nối SePay, không có STK hay mã QR thật
export function DepositDemo({ code, amount, onState }: { code: string; amount: number; onState: (s: string) => void }) {
  const [state, setState] = useState<keyof typeof LABEL>('wait');
  const [end] = useState(() => Date.now() + 10 * 60 * 1000);
  const [left, setLeft] = useState(600);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (state !== 'wait') return;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) setState('expired');
    }, 500);
    return () => clearInterval(id);
  }, [state, end]);

  useEffect(() => {
    if (state !== 'check') return;
    const id = setTimeout(() => setState('ok'), 2000);
    return () => clearTimeout(id);
  }, [state]);

  // chỉ báo khi trạng thái đổi
  useEffect(() => onState(state), [state]); // eslint-disable-line react-hooks/exhaustive-deps

  const copy = (label: string, value: string) => navigator.clipboard?.writeText(value).then(() => setCopied(label), () => setCopied(''));

  return (
    <section aria-label="Thanh toán cọc (mô phỏng)" className="rounded-2xl border border-[var(--color-line)] bg-white p-4 text-center text-sm sm:p-6">
      <p role="status" className="font-bold text-[var(--color-bronze)]">{LABEL[state]}</p>
      {state === 'wait' && <p className="font-display text-3xl">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>}
      <div className="mx-auto my-3 flex size-40 items-center justify-center rounded-xl border border-dashed border-[var(--color-bronze)] text-stone-500">Mã QR mô phỏng</div>
      <p>Tiền cọc <b>{amount.toLocaleString('vi-VN')}đ</b> · Nội dung <b>{code}</b></p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button type="button" className={btn} onClick={() => copy('số tiền', String(amount))}>Sao chép số tiền</button>
        <button type="button" className={btn} onClick={() => copy('nội dung', code)}>Sao chép nội dung</button>
        {state === 'wait' && <button type="button" className={`${btn} bg-[#18181b] text-white`} onClick={() => setState('check')}>Mô phỏng đã chuyển khoản</button>}
        {state === 'wait' && <button type="button" className={btn} onClick={() => setState('expired')}>Mô phỏng hết hạn</button>}
      </div>
      <p className="mt-2 text-stone-600">{copied && `Đã sao chép ${copied}. `}Bản demo: đừng chuyển tiền, chưa có lịch nào được giữ.</p>
    </section>
  );
}
