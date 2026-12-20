import { useMemo, useState } from 'react';
import {
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  DEMO_CATALOG,
  formatVnd,
  type CatalogCategory,
  type CatalogItem,
} from './data/demoCatalog';

interface CartEntry {
  item: CatalogItem;
  quantity: number;
}

type FilterTab = 'all' | CatalogCategory;

export default function App() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_CATALOG.filter((item) => {
      const matchTab = activeTab === 'all' || item.category === activeTab;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [activeTab, query]);

  const cartEntries = useMemo(() => Object.values(cart), [cart]);
  const totalCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );
  const totalAmount = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.item.priceVnd * entry.quantity,
        0
      ),
    [cartEntries]
  );

  const addToCart = (item: CatalogItem) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: nextQty },
      };
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const clearCart = () => setCart({});

  return (
    <div className="min-h-dvh bg-[#FAF8F5] text-[#1C1917] pb-28">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-stone-900">
                Piercing From Home
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-900">
                <Sparkles className="h-3 w-3" />
                Demo B1
              </span>
            </div>
            <p className="text-xs text-stone-500">
              Dữ liệu mẫu · Độc lập Google/Supabase
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Mở giỏ hàng"
            className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-stone-200 bg-white px-3 text-stone-800 shadow-xs active:scale-95"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalCount > 0 && (
              <span className="ml-1.5 rounded-full bg-stone-900 px-1.5 py-0.5 text-xs font-semibold text-white">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-md px-4 pt-4">
        {/* Demo Notice Banner */}
        <section className="mb-4 rounded-2xl border border-amber-200/80 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
          <p className="font-semibold">Bản xem trước B1 (Demo)</p>
          <p className="mt-0.5 text-amber-900/85">
            Trải nghiệm danh mục dịch vụ/sản phẩm và giỏ hàng mẫu trên điện thoại.
            Chưa tạo đơn, giữ slot hay thanh toán.
          </p>
        </section>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm dịch vụ xỏ hoặc khuyên..."
            className="min-h-[44px] w-full rounded-xl border border-stone-200 bg-white pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa tìm kiếm"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Danh mục"
          className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl bg-stone-200/60 p-1"
        >
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'service', label: 'Dịch vụ xỏ' },
              { id: 'product', label: 'Khuyên & Care' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-lg px-2 text-xs font-medium transition ${
                  active
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Catalog List */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
            <p className="text-sm font-medium text-stone-800">
              Không tìm thấy mục phù hợp
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Thử từ khóa khác hoặc chuyển sang tab Tất cả.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTab('all');
              }}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-stone-900 px-4 text-xs font-semibold text-white active:scale-95"
            >
              Xem tất cả danh mục
            </button>
          </div>
        ) : (
          <ul className="space-y-3">
            {filteredItems.map((item) => {
              const inCartQty = cart[item.id]?.quantity ?? 0;
              return (
                <li
                  key={item.id}
                  className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${item.accentBg} ${item.accentText}`}
                        >
                          {item.category === 'service' ? 'Dịch vụ' : 'Sản phẩm'}
                        </span>
                        {item.badge && (
                          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2 text-base font-semibold leading-snug text-stone-900">
                        {item.name}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600">
                        {item.subtitle}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-stone-500">
                        {item.durationOrSpec}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-3">
                    <div>
                      <span className="block text-[11px] text-stone-400">
                        Giá tham khảo (Demo)
                      </span>
                      <span className="text-base font-bold text-stone-900">
                        {formatVnd(item.priceVnd)}
                      </span>
                    </div>

                    {inCartQty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white transition active:scale-95"
                      >
                        <Plus className="h-4 w-4" />
                        Thêm vào giỏ
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Giảm số lượng ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-stone-800 shadow-2xs active:scale-95"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[28px] text-center text-sm font-semibold text-stone-900">
                          {inCartQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Tăng số lượng ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900 text-white shadow-2xs active:scale-95"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      {/* Sticky Bottom Cart Bar */}
      {totalCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 px-4 py-3 backdrop-blur-md">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div>
              <p className="text-xs text-stone-500">
                Giỏ demo · {totalCount} mục
              </p>
              <p className="text-base font-bold text-stone-900">
                {formatVnd(totalAmount)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 text-sm font-semibold text-white active:scale-95"
            >
              <ShoppingBag className="h-4 w-4" />
              Xem giỏ hàng
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer / Bottom Sheet */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[1px]"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Giỏ hàng Demo B1"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85dvh] w-full max-w-md flex-col rounded-t-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  Giỏ hàng (Demo B1)
                </h3>
                <p className="text-xs text-stone-500">
                  Thêm, đổi số lượng hoặc xóa mục
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Đóng giỏ hàng"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-stone-700 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartEntries.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-stone-300" />
                  <p className="mt-3 text-sm font-medium text-stone-800">
                    Giỏ hàng đang trống
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Chọn dịch vụ xỏ hoặc khuyên ở danh mục để thử nghiệm.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cartEntries.map(({ item, quantity }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200/80 p-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-stone-900">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-500">
                          {formatVnd(item.priceVnd)} × {quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Giảm ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 active:scale-95"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[24px] text-center text-sm font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Tăng ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 active:scale-95"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Xóa ${item.name}`}
                          className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 active:scale-95"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartEntries.length > 0 && (
              <div className="border-t border-stone-100 bg-stone-50/70 px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm text-stone-600">Tạm tính (Demo)</span>
                  <span className="text-lg font-bold text-stone-900">
                    {formatVnd(totalAmount)}
                  </span>
                </div>
                <p className="mb-3 rounded-xl bg-amber-100/70 px-3 py-2 text-xs text-amber-950">
                  Phạm vi B1 chỉ dừng ở giỏ hàng mẫu. Không tạo đơn, không giữ
                  slot và không thanh toán.
                </p>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-stone-300 bg-white text-sm font-semibold text-stone-700 active:scale-95"
                >
                  Xóa toàn bộ giỏ demo
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
