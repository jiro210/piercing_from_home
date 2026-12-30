import { Heart, MySet } from './components/Extras';
import { Trust, HomeSections, Footer, tabFromPath, useRoute } from './components/Sections';
import { Gallery, Info } from './components/Pages';
import { TopBar } from './components/TopBar';
import './fx';
import { useMemo, useRef, useState } from 'react';
import {
  CreditCard,
  Home,
  Menu,
  MessageSquare,
  Minus,
  Plus,
  Search,
  User,
  X,
} from 'lucide-react';
import {
  DEMO_CATALOG,
  formatVnd,
  HERO_SLIDES,
  MENU_GROUPS,
  type CatalogItem,
  type MenuGroupId,
} from './data/demoCatalog';
import { BookingDemo } from './components/BookingDemo';
import { HeroSlider } from './components/HeroSlider';
import { CategoryMenuDrawer } from './components/CategoryMenuDrawer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import {
  CheckoutTab,
  MessagesTab,
  ProfileTab,
  type CartEntry,
} from './components/TabViews';

type BottomTab = 'home' | 'booking' | 'gallery' | 'info' | 'checkout' | 'messages' | 'profile';

function normalizeSearch(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
}

export default function App() {
  const [activeTab, setActiveTab] = useState<BottomTab>(() => tabFromPath<BottomTab>());
  useRoute(activeTab, setActiveTab);
  const [limit, setLimit] = useState(() => (innerWidth < 640 ? 4 : 8));
  const [activeGroup, setActiveGroup] = useState<MenuGroupId>('all');
  const [query, setQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const catalogRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hamburgerButtonRef = useRef<HTMLButtonElement>(null);

  const featuredServices = useMemo(
    () => DEMO_CATALOG.filter((item) => item.featured),
    []
  );

  const filteredItems = useMemo(() => {
    const q = normalizeSearch(query.trim());
    return DEMO_CATALOG.filter((item) => {
      const matchGroup = activeGroup === 'all' || item.groupId === activeGroup;
      const groupLabel = MENU_GROUPS.find((group) => group.id === item.groupId)?.label;
      const groupName = groupLabel?.split(' (')[0] ?? '';
      const matchQuery =
        !q ||
        [item.name, item.subtitle, item.positionTag, groupName].some((field) =>
          normalizeSearch(field).includes(q),
        );
      return matchGroup && matchQuery;
    });
  }, [activeGroup, query]);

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
    window.dispatchEvent(new CustomEvent('pfh:cart', { detail: item.name }));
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

  const handleSelectGroup = (groupId: MenuGroupId) => {
    setActiveGroup(groupId);
    setActiveTab('home');
    window.setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const activeGroupMeta = MENU_GROUPS.find((g) => g.id === activeGroup);

  const bottomNavItems: Array<{
    id: BottomTab;
    label: string;
    icon: typeof Home;
    badge?: number;
  }> = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    {
      id: 'checkout',
      label: 'Thanh toán',
      icon: CreditCard,
      badge: totalCount > 0 ? totalCount : undefined,
    },
    { id: 'messages', label: 'Nhắn tin', icon: MessageSquare },
    { id: 'profile', label: 'Cá nhân', icon: User },
  ];

  return (
    <div className="min-h-dvh bg-[#F8F6F2] text-[#18181B] pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-[#F8F6F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              ref={hamburgerButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Mở menu nhóm dịch vụ"
              aria-expanded={isMenuOpen}
              aria-haspopup="dialog"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[#18181B] shadow-2xs transition hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className="min-w-0 text-left"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-display truncate text-lg font-semibold tracking-tight text-[#18181B] sm:text-2xl">
                  Piercing From Home
                </span>
              </div>
              <p className="truncate text-[11px] text-stone-500">
                Studio tại nhà
              </p>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('checkout')}
            aria-label="Đi tới tab Thanh toán và xem giỏ hàng"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[var(--color-line)] bg-white px-3.5 text-xs font-semibold text-[#18181B] shadow-2xs transition hover:bg-stone-50 active:scale-95"
          >
            <span className="hidden sm:inline">Giỏ hàng</span>
            <span className="rounded-full bg-[#18181B] px-2 py-0.5 text-[11px] font-semibold text-white">
              {totalCount}
            </span>
          </button>
        </div>
        <TopBar tab={activeTab} group={activeGroup} onTab={setActiveTab} onGroup={handleSelectGroup} />
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-3 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        {activeTab === 'home' && (
          <div className="space-y-8 sm:space-y-12">
            {/* Hero Slider */}
            <HeroSlider slides={HERO_SLIDES} onSelectGroup={handleSelectGroup} />
            <Trust />


            {/* Featured Services Section */}
            <section aria-labelledby="featured-heading">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-bronze)]">
                    Gợi ý theo vị trí
                  </p>
                  <h2
                    id="featured-heading"
                    className="font-display text-2xl font-semibold text-[#18181B] sm:text-3xl"
                  >
                    Dịch vụ nổi bật
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(true)}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--color-line)] bg-white px-4 text-xs font-semibold text-[#18181B] hover:bg-stone-50"
                >
                  Xem theo nhóm vị trí
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {featuredServices.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B] backdrop-blur-sm">
                        {item.positionTag}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-[#18181B]">
                        {item.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-stone-500">
                        {item.subtitle}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-bold text-[#18181B]">
                          {formatVnd(item.priceVnd)}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--color-bronze)]">
                          Xem chi tiết →
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Full Catalog Section */}
            <section ref={catalogRef} aria-labelledby="catalog-heading" className="scroll-mt-20">
              <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-bronze)]">
                    Danh mục dịch vụ
                  </p>
                  <h2
                    id="catalog-heading"
                    className="font-display text-2xl font-semibold text-[#18181B] sm:text-3xl"
                  >
                    {activeGroupMeta?.label ?? 'Tất cả dịch vụ & sản phẩm'}
                  </h2>
                </div>

                {/* Expanding Search with animated suggestions (adapted from lucian-uxui-prompt #027, MIT) */}
                <div
                  className="relative z-20 w-full lg:max-w-sm"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setIsSearchOpen(false);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && isSearchOpen) {
                      event.preventDefault();
                      event.stopPropagation();
                      searchInputRef.current?.focus();
                      setIsSearchOpen(false);
                    }
                  }}
                >
                  <div
                    className={`relative transition-all duration-300 ${
                      isSearchOpen ? 'scale-[1.01]' : ''
                    }`}
                  >
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={query}
                      onFocus={() => setIsSearchOpen(true)}
                      onClick={() => setIsSearchOpen(true)}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setIsSearchOpen(true);
                      }}
                      placeholder="Tìm vị trí xỏ hoặc khuyên..."
                      aria-label="Tìm vị trí xỏ hoặc khuyên"
                      aria-controls={isSearchOpen ? "catalog-search-suggestions" : undefined}
                      className={`min-h-[46px] w-full rounded-full border bg-white pl-10 pr-10 text-sm text-[#18181B] placeholder:text-stone-400 transition-all duration-300 focus:outline-none ${
                        isSearchOpen
                          ? 'border-[#18181B] shadow-[0_0_0_3px_rgba(24,24,27,0.08),0_14px_30px_-16px_rgba(24,24,27,0.35)]'
                          : 'border-[var(--color-line)]'
                      }`}
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="Xóa từ khóa tìm kiếm"
                        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-stone-500 hover:bg-stone-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {isSearchOpen && (
                    <div
                      id="catalog-search-suggestions"
                      role="region"
                      aria-label="Gợi ý tìm kiếm nhanh"
                      className="animate-pfh-search-pop absolute inset-x-0 top-[54px] rounded-2xl border border-[var(--color-line)] bg-white p-2.5 shadow-[0_24px_48px_-24px_rgba(24,24,27,0.3)]"
                    >
                      <p className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                        {query.trim() ? 'Kết quả phù hợp' : 'Gợi ý nhanh'}
                      </p>
                      <div className="mb-2 flex flex-wrap gap-1.5 px-1">
                        {['Lobe', 'Helix', 'Conch', 'Titanium'].map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setQuery(chip)}
                            className="rounded-full bg-[var(--color-bronze-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-bronze)] hover:bg-[#e7dccb]"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                      {filteredItems.length === 0 ? (
                        <p className="px-2 py-3 text-center text-xs text-stone-500">
                          Không có mục khớp “{query.trim()}”
                        </p>
                      ) : (
                        <ul className="max-h-56 space-y-1 overflow-y-auto">
                          {filteredItems.slice(0, 4).map((item, idx) => (
                            <li
                              key={item.id}
                              style={{ animationDelay: `${idx * 45}ms` }}
                              className="animate-pfh-search-opt"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedItem(item);
                                  setIsSearchOpen(false);
                                }}
                                className="flex w-full items-center gap-2.5 rounded-xl p-2 text-left transition hover:bg-[#F8F6F2]"
                              >
                                <img
                                  src={item.imageUrl}
                                  alt=""
                                  className="h-9 w-9 shrink-0 rounded-lg object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-semibold text-[#18181B]">
                                    {item.name}
                                  </p>
                                  <p className="truncate text-[11px] text-stone-500">
                                    {item.positionTag} · {formatVnd(item.priceVnd)}
                                  </p>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Group Chips */}
              <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
                {MENU_GROUPS.map((group) => {
                  const active = activeGroup === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveGroup(group.id)}
                      className={`min-h-[40px] shrink-0 rounded-full border px-4 text-xs font-semibold transition active:scale-95 ${
                        active
                          ? 'border-[#18181B] bg-[#18181B] text-white'
                          : 'border-[var(--color-line)] bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      {group.id === 'all' ? 'Tất cả' : group.label}
                    </button>
                  );
                })}
              </div>

              {/* Catalog Grid */}
              {filteredItems.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
                  <p className="text-base font-semibold text-[#18181B]">
                    Không tìm thấy mục phù hợp
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Hãy thử từ khóa khác hoặc quay về nhóm Tất cả.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setActiveGroup('all');
                    }}
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#18181B] px-5 text-xs font-semibold text-white active:scale-95"
                  >
                    Xem tất cả danh mục
                  </button>
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <span data-catalog className="absolute" />
                  {filteredItems.slice(0, limit).map((item) => {
                    const inCartQty = cart[item.id]?.quantity ?? 0;
                    return (
                      <li
                        key={item.id}
                        className="relative flex flex-col overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white shadow-2xs"
                      >
                        <Heart id={item.id} />
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="group relative aspect-[4/3] w-full overflow-hidden bg-stone-100 text-left"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-[#18181B]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                              {item.category === 'service' ? 'Dịch vụ' : 'Sản phẩm'}
                            </span>
                            {item.badge && (
                              <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#18181B]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                        </button>

                        <div className="flex flex-1 flex-col p-4">
                          <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="text-left"
                          >
                            <h3 className="text-base font-semibold leading-snug text-[#18181B] hover:underline">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-stone-600">
                              {item.subtitle}
                            </p>
                          </button>

                          <div className="mt-auto flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5 mt-4">
                            <div>
                              <span className="block text-[10px] uppercase tracking-wider text-stone-400">
                                Giá
                              </span>
                              <span className="text-base font-bold text-[#18181B]">
                                {formatVnd(item.priceVnd)}
                              </span>
                            </div>

                            {inCartQty === 0 ? (
                              <button
                                type="button"
                                onClick={() => addToCart(item)}
                                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#18181B] px-4 text-xs font-semibold text-white transition hover:bg-stone-800 active:scale-95"
                              >
                                <Plus className="h-4 w-4" />
                                Thêm giỏ
                              </button>
                            ) : (
                              <div className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-[#F8F6F2] p-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, -1)}
                                  aria-label={`Giảm số lượng ${item.name}`}
                                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#18181B] active:scale-95"
                                >
                                  <Minus className="h-4 w-4" />
                                </button>
                                <span className="min-w-[24px] text-center text-sm font-semibold">
                                  {inCartQty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, 1)}
                                  aria-label={`Tăng số lượng ${item.name}`}
                                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18181B] text-white active:scale-95"
                                >
                                  <Plus className="h-4 w-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        )}

        {activeTab === 'booking' && <BookingDemo />}

        {activeTab === 'gallery' && <Gallery onBook={() => setActiveTab('booking')} />}
        {activeTab === 'info' && <Info />}

        {activeTab === 'checkout' && (
          <CheckoutTab
            entries={cartEntries}
            totalAmount={totalAmount}
            onUpdateQty={updateQuantity}
            onRemove={removeFromCart}
            onClear={() => setCart({})}
            onGoHome={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'messages' && <MessagesTab />}

        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'home' && limit < filteredItems.length && <button type="button" className="mx-auto mt-4 block min-h-[44px] rounded-full border border-[#18181b] px-6 text-sm font-semibold" onClick={() => setLimit(limit + 8)}>Xem thêm ({filteredItems.length - limit})</button>}
        {activeTab === 'home' && <><MySet /><HomeSections /></>}
        <Footer />
      </main>

      {/* Fixed Bottom Navigation — exactly 4 items, usable on PC & mobile */}
      <nav
        aria-label="Điều hướng chính"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-white/95 backdrop-blur-md pb-safe"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-4 px-1 pt-1.5 sm:px-4">
          {bottomNavItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition active:scale-95 ${
                  active
                    ? 'text-[#18181B]'
                    : 'text-stone-500 hover:text-[#18181B]'
                }`}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                  {tab.badge !== undefined && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--color-bronze)] px-1 text-[10px] font-bold text-white">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[11px] leading-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                  {tab.label}
                </span>
                {active && (
                  <span className="animate-pfh-nav-indicator mt-0.5 h-0.5 w-6 rounded-full bg-[#18181B]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Multi-group Hamburger Drawer */}
      <CategoryMenuDrawer
        open={isMenuOpen}
        activeGroup={activeGroup}
        openerRef={hamburgerButtonRef}
        onClose={() => setIsMenuOpen(false)}
        onSelectGroup={handleSelectGroup}
      />

      {/* Service / Product Detail Modal */}
      <ServiceDetailModal
        item={selectedItem}
        inCartQty={selectedItem ? cart[selectedItem.id]?.quantity ?? 0 : 0}
        onClose={() => setSelectedItem(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
