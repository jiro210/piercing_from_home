import { useEffect, useState } from 'react';
import { API } from './online';

const btn = 'min-h-[44px] rounded-full border border-[var(--color-line)] px-4 text-sm font-semibold';

export function DepositDemo({ code, amount, onClaim }: { code: string; amount: number; onClaim: () => void }) {
  const [pay, setPay] = useState<{ bank: string; account: string; holder: string } | null>(null);
  const [end] = useState(() => Date.now() + 600000);
  const [left, setLeft] = useState(600);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState('');
  useEffect(() => { fetch(API + '/payinfo').then((r) => r.json()).then((p) => p.account && setPay(p)).catch(() => {}); }, []);
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 500);
    return () => clearInterval(id);
  }, [end]);
  const copy = (label: string, value: string) => navigator.clipboard?.writeText(value).then(() => setCopied(label), () => {});
  const label = sent ? 'CHỜ TIỆM KIỂM TRA' : left ? 'CHỜ QUÉT MÃ' : 'HẾT HẠN / CẦN HỖ TRỢ';
  return (
    <section aria-label="Thanh toán cọc" className="rounded-2xl border border-[var(--color-line)] bg-white p-4 text-center text-sm sm:p-6">
      <p role="status" className="font-bold text-[var(--color-bronze)]">{label}</p>
      {!sent && left > 0 && <p className="font-display text-3xl">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>}
      {pay && left > 0 ? (
        <>
          <img className="mx-auto my-3 w-64" alt="Mã VietQR đặt cọc" src={`https://img.vietqr.io/image/${encodeURIComponent(pay.bank)}-${encodeURIComponent(pay.account)}-compact2.png?amount=${amount}&addInfo=${code}&accountName=${encodeURIComponent(pay.holder)}`} />
          <p>{pay.bank} · <b>{pay.account}</b> · {pay.holder}</p>
        </>
      ) : !pay && (
        <div className="my-3">
          <div aria-hidden="true" className="mx-auto size-40 rounded-lg border-8 border-white opacity-60" style={{ background: 'repeating-conic-gradient(#18181b 0 25%, #fff 0 50%) 0 0 / 16px 16px' }} />
          <p className="font-bold">MÃ QR MẪU · không quét, không chuyển tiền</p>
          <p>Ngân hàng mẫu · 0000000000 · TEN TIEM</p>
        </div>
      )}
      <p>Tiền cọc <b>{amount.toLocaleString('vi-VN')}đ</b> · Nội dung <b>{code}</b></p>
      {pay && left > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <button type="button" className={btn} onClick={() => copy('số tài khoản', pay.account)}>Sao chép số TK</button>
          <button type="button" className={btn} onClick={() => copy('số tiền', String(amount))}>Sao chép số tiền</button>
          <button type="button" className={btn} onClick={() => copy('nội dung', code)}>Sao chép nội dung</button>
          {!sent && <button type="button" className={`${btn} bg-[#18181b] text-white`} onClick={() => { setSent(true); onClaim(); }}>Tôi đã chuyển khoản</button>}
        </div>
      )}
      <p className="mt-2 text-stone-600">{copied && `Đã sao chép ${copied}.`}</p>
    </section>
  );
}
