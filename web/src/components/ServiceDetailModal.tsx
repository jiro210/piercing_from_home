import { CheckCircle2, Clock, Plus, ShieldCheck, X } from 'lucide-react';
import {
  MATERIAL_NOTES,
  SAFETY_PROCESS_STEPS,
  formatVnd,
  type CatalogItem,
} from '../data/demoCatalog';

interface ServiceDetailModalProps {
  item: CatalogItem | null;
  inCartQty: number;
  onClose: () => void;
  onAddToCart: (item: CatalogItem) => void;
}

export function ServiceDetailModal({
  item,
  inCartQty,
  onClose,
  onAddToCart,
}: ServiceDetailModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Chi tiết ${item.name}`}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        {/* Image Header */}
        <div className="relative aspect-[4/3] w-full shrink-0 bg-stone-100 sm:aspect-[16/9]">
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết"
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#18181B] shadow-md backdrop-blur-sm active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
          <span className="absolute bottom-3 left-4 rounded-full bg-[#18181B]/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {item.positionTag}
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[var(--color-bronze-soft)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-bronze)]">
              {item.category === 'service' ? 'Dịch vụ tại nhà' : 'Sản phẩm khuyên & chăm sóc'}
            </span>
            {item.badge && (
              <span className="rounded-md bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-700">
                {item.badge}
              </span>
            )}
          </div>

          <h2 className="font-display mt-2 text-2xl font-semibold text-[#18181B] sm:text-3xl">
            {item.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            {item.description}
          </p>

          {/* Meta Grid */}
          <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl border border-[var(--color-line)] bg-[#F8F6F2] p-3.5 text-xs sm:grid-cols-3">
            <div className="flex items-center gap-2 text-stone-700">
              <Clock className="h-4 w-4 shrink-0 text-[var(--color-bronze)]" />
              <span>{item.durationOrSpec}</span>
            </div>
            {item.healingTime && (
              <div className="flex items-center gap-2 text-stone-700">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-bronze)]" />
                <span>Lành dự kiến: {item.healingTime}</span>
              </div>
            )}
            {item.painLevel && (
              <div className="flex items-center gap-2 text-stone-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-bronze)]" />
                <span>Mức độ: {item.painLevel}</span>
              </div>
            )}
          </div>

          {/* Includes */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Bao gồm trong gói (Demo)
            </p>
            <ul className="mt-2.5 space-y-2">
              {item.includes.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm text-stone-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Process (from Aura Luxe content reference) */}
          {item.category === 'service' && (
            <div className="mt-5 rounded-2xl border border-[var(--color-line)] bg-[#F8F6F2] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Quy trình an toàn (tham khảo)
              </p>
              <ol className="mt-2.5 space-y-1.5 text-sm text-stone-700">
                {SAFETY_PROCESS_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[var(--color-bronze)] ring-1 ring-[var(--color-line)]">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Material Guide (from Aura Luxe content reference) */}
          {item.groupId === 'jewelry' && (
            <div className="mt-5 rounded-2xl border border-[var(--color-line)] bg-[#F8F6F2] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Lưu ý chất liệu khuyên (tham khảo)
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm text-stone-700">
                {MATERIAL_NOTES.map((mat) => (
                  <li key={mat.name}>
                    <span className="font-semibold text-[#18181B]">{mat.name}:</span>{' '}
                    <span>{mat.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Footer Action */}
        <div className="flex items-center justify-between gap-4 border-t border-[var(--color-line)] bg-white px-5 py-4 sm:px-7">
          <div>
            <span className="block text-[11px] text-stone-500">
              {item.category === 'service'
                ? 'Giá công xỏ (Demo B1 · chưa gồm khuyên)'
                : 'Giá tham khảo (Demo B1)'}
            </span>
            <span className="text-lg font-bold text-[#18181B]">
              {formatVnd(item.priceVnd)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onAddToCart(item);
              onClose();
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#18181B] px-6 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            {inCartQty > 0 ? `Thêm nữa (đang có ${inCartQty})` : 'Thêm vào giỏ demo'}
          </button>
        </div>
      </div>
    </div>
  );
}
