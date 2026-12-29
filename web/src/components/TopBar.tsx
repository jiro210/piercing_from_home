import type { MenuGroupId } from '../data/demoCatalog';
import { PATHS } from './Sections';

type Tab = 'home' | 'booking' | 'gallery' | 'info' | 'checkout' | 'messages' | 'profile';
const items: [Tab, string][] = [['home', 'Trang chủ'], ['booking', 'Đặt lịch'], ['gallery', 'Ảnh khách'], ['info', 'Kiến thức'], ['checkout', 'Giỏ hàng'], ['messages', 'Nhắn tin'], ['profile', 'Cá nhân']];

export function TopBar({ tab, onTab }: { tab: string; group: MenuGroupId; onTab: (t: Tab) => void; onGroup: (g: MenuGroupId) => void }) {
  return (
    <nav aria-label="Trang" className="mx-auto grid max-w-7xl grid-cols-4 gap-1.5 px-3 pb-2 sm:px-6 lg:grid-cols-7 lg:px-8">
      {items.map(([id, label], i) => (
        <a key={id} href={PATHS[id]} data-book={id === 'booking' || undefined} aria-current={tab === id ? 'page' : undefined}
          onClick={(e) => { e.preventDefault(); onTab(id); }}
          className={`${i > 3 ? 'hidden lg:flex' : 'flex'} min-h-[44px] items-center justify-center rounded-full border text-xs font-semibold ${tab === id ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[var(--color-line)] bg-white'}`}>{label}</a>
      ))}
    </nav>
  );
}
