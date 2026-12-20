import {
  CalendarClock,
  CreditCard,
  Lock,
  MessageSquare,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { formatVnd, type CatalogItem } from '../data/demoCatalog';

export interface CartEntry {
  item: CatalogItem;
  quantity: number;
}

interface CheckoutTabProps {
  entries: CartEntry[];
  totalAmount: number;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onGoHome: () => void;
}

export function CheckoutTab({
  entries,
  totalAmount,
  onUpdateQty,
  onRemove,
  onClear,
  onGoHome,
}: CheckoutTabProps) {
  return (
    <section className="mx-auto max-w-4xl">
      <div className="mb-5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-bronze)]">
          Thanh toán · Chế độ xem trước Demo B1
        </span>
        <h2 className="font-display mt-1 text-3xl font-semibold text-[#18181B]">
          Giỏ hàng & Tạm tính
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Quản lý các dịch vụ xỏ và khuyên đã chọn. Chưa kết nối cổng thanh toán VietQR,
          chưa tạo đơn hay giữ slot thật.
        </p>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-stone-300" />
          <p className="mt-3 text-base font-semibold text-[#18181B]">
            Giỏ hàng demo đang trống
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Hãy quay lại Trang chủ để xem ảnh cận cảnh và thêm dịch vụ hoặc khuyên.
          </p>
          <button
            type="button"
            onClick={onGoHome}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#18181B] px-6 text-sm font-semibold text-white active:scale-95"
          >
            Về Trang chủ
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <ul className="space-y-3">
            {entries.map(({ item, quantity }) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-line)] bg-white p-3.5 sm:flex-nowrap"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#18181B]">
                      {item.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {formatVnd(item.priceVnd)} · {item.positionTag}
                    </p>
                  </div>
                </div>

                <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-line)] bg-[#F8F6F2] p-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Giảm ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#18181B] active:scale-95"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[26px] text-center text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Tăng ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18181B] text-white active:scale-95"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Xóa ${item.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 active:scale-95"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="h-fit rounded-3xl border border-[var(--color-line)] bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
              <CreditCard className="h-4 w-4 text-[var(--color-bronze)]" />
              Tóm tắt tạm tính (Demo)
            </div>
            <div className="mt-4 flex items-center justify-between border-b border-[var(--color-line)] pb-3 text-sm">
              <span className="text-stone-600">Tạm tính dịch vụ & khuyên</span>
              <span className="text-lg font-bold text-[#18181B]">
                {formatVnd(totalAmount)}
              </span>
            </div>
            <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
              <strong className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                Khóa thanh toán thật ở bản B1
              </strong>
              <p className="mt-1 text-amber-900/90">
                VietQR, % tiền cọc và STK ngân hàng sẽ chỉ lấy từ contract API thật ở bước
                triển khai tiếp theo.
              </p>
            </div>
            <button
              type="button"
              onClick={onClear}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-stone-300 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 active:scale-95"
            >
              Xóa toàn bộ giỏ demo
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export function MessagesTab() {
  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-bronze)]">
          Hộp thư · Trạng thái Demo B1
        </span>
        <h2 className="font-display mt-1 text-3xl font-semibold text-[#18181B]">
          Nhắn tin tư vấn
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Kênh trao đổi trực tiếp với thợ xỏ sẽ hoạt động sau khi kết nối tài khoản và hệ thống
          hộp thư thật.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white">
        <div className="flex items-center gap-3 border-b border-[var(--color-line)] bg-[#F8F6F2] px-5 py-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18181B] text-white">
            <MessageSquare className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#18181B]">
              Studio Piercing From Home (Demo)
            </p>
            <p className="text-xs text-stone-500">Chế độ xem trước — chưa gửi tin nhắn thật</p>
          </div>
        </div>

        <div className="space-y-3 p-5 text-sm">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F8F6F2] px-4 py-3 text-stone-800">
            Xin chào! Khi bản chính thức mở, bạn có thể gửi ảnh dáng tai để thợ xỏ tư vấn vị
            trí Helix, Conch hoặc kích thước khuyên phù hợp ngay tại đây.
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#18181B] px-4 py-3 text-white">
            Tin nhắn mẫu: Mình muốn xem gợi ý phối 2 lỗ dái tai và 1 lỗ Helix tại nhà.
          </div>
        </div>

        <div className="border-t border-[var(--color-line)] bg-stone-50 px-5 py-3.5 text-xs text-stone-500">
          Ghi chú biên: Ô nhập và gửi tin nhắn bị vô hiệu hóa trong bản B1 để không phát sinh
          dữ liệu giả lên backend.
        </div>
      </div>
    </section>
  );
}

export function ProfileTab() {
  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-bronze)]">
          Cá nhân · Khách chưa đăng nhập (Demo B1)
        </span>
        <h2 className="font-display mt-1 text-3xl font-semibold text-[#18181B]">
          Tài khoản của bạn
        </h2>
      </div>

      <div className="rounded-3xl border border-[var(--color-line)] bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-bronze-soft)] text-[var(--color-bronze)]">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-base font-semibold text-[#18181B]">Khách xem trước</p>
              <p className="text-xs text-stone-500">
                Độc lập Google / Supabase ở bản Demo B1
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
            Chưa kết nối đăng nhập
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-line)] bg-[#F8F6F2] p-4">
            <CalendarClock className="h-5 w-5 text-[var(--color-bronze)]" />
            <p className="mt-2 text-sm font-semibold text-[#18181B]">Lịch hẹn của tôi</p>
            <p className="mt-1 text-xs leading-relaxed text-stone-600">
              Hiển thị trạng thái giữ slot, địa chỉ tại nhà và hướng dẫn trước buổi xỏ sau khi
              đăng nhập.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--color-line)] bg-[#F8F6F2] p-4">
            <ShieldCheckIcon />
            <p className="mt-2 text-sm font-semibold text-[#18181B]">Hồ sơ chăm sóc</p>
            <p className="mt-1 text-xs leading-relaxed text-stone-600">
              Lưu lại các vị trí đã xỏ, kích thước khuyên và lịch hẹn thay khuyên ngắn.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShieldCheckIcon() {
  return <Lock className="h-5 w-5 text-[var(--color-bronze)]" />;
}
