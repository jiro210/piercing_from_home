import { HeaderExtras } from './More';
import type { MenuGroupId } from '../data/demoCatalog';
import { PATHS } from './Sections';

type Tab = 'home' | 'booking' | 'gallery' | 'info' | 'profile';
const items: [Tab, string][] = [['home', 'Trang chủ'], ['booking', 'Đặt lịch'], ['info', 'Kiến thức'], ['profile', 'Tài khoản']];

export function TopBar({ tab, onTab }: { tab: string; group: MenuGroupId; onTab: (t: Tab) => void; onGroup: (g: MenuGroupId) => void }) {
  return (
    <nav aria-label="Trang" className="mx-auto flex max-w-7xl justify-between px-3 sm:justify-center sm:gap-10 sm:px-6">
      {items.map(([id, label]) => (
        <a key={id} href={PATHS[id]} data-book={id === 'booking' || undefined} aria-current={tab === id ? 'page' : undefined}
          onClick={(e) => { e.preventDefault(); onTab(id); }}
          className={`flex min-h-[44px] items-center border-b-2 text-[13px] ${tab === id ? 'border-[#18181b] font-semibold' : 'border-transparent text-stone-600'}`}>{label}</a>
      ))}
      <HeaderExtras onHome={() => onTab('home')} onBook={() => onTab('booking')} />
    </nav>
  );
}
