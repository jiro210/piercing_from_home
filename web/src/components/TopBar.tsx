import { MENU_GROUPS, type MenuGroupId } from '../data/demoCatalog';

type Tab = 'home' | 'booking';
const chip = 'min-h-[40px] shrink-0 rounded-full border px-4 text-xs font-semibold transition';

export function TopBar({ tab, group, onTab, onGroup }: { tab: string; group: MenuGroupId; onTab: (t: Tab) => void; onGroup: (g: MenuGroupId) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-3 pb-2 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-2">
        {([['home', 'Trang chủ'], ['booking', 'Đặt lịch']] as const).map(([id, label]) => (
          <button key={id} type="button" data-book={id === 'booking' || undefined} aria-current={tab === id ? 'page' : undefined} onClick={() => onTab(id)} className={`${chip} ${tab === id ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[var(--color-line)] bg-white'}`}>{label}</button>
        ))}
      </div>
      {tab === 'home' && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
          {MENU_GROUPS.map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} className={`${chip} ${group === g.id ? 'border-[var(--color-bronze)] bg-[var(--color-bronze-soft)]' : 'border-[var(--color-line)] bg-white'}`}
              onClick={() => { onGroup(g.id); setTimeout(() => document.querySelector('[data-catalog]')?.parentElement?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); }}>
              {g.id === 'all' ? 'Tất cả' : g.label.split(' (')[0]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
