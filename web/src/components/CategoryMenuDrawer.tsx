import { useEffect, useRef, type RefObject } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { DEMO_CATALOG, MENU_GROUPS, type MenuGroupId } from '../data/demoCatalog';
import { PATHS } from './Sections';

interface Props { open: boolean; activeGroup: MenuGroupId; openerRef?: RefObject<HTMLButtonElement | null>; onClose: () => void; onSelectGroup: (id: MenuGroupId) => void }
const PAGES = [['home', 'Trang chủ'], ['booking', 'Đặt lịch'], ['info', 'Kiến thức và chính sách'], ['checkout', 'Giỏ hàng'], ['profile', 'Tài khoản']];

export function CategoryMenuDrawer({ open, activeGroup, onClose, onSelectGroup }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  const goto = (tab: string) => { history.pushState(null, '', PATHS[tab]); dispatchEvent(new PopStateEvent('popstate')); onClose(); };
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="Menu" className="drawer">
      <div className="flex min-h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <b className="font-display text-2xl">Piercing From Home</b>
          <button type="button" aria-label="Đóng menu" onClick={onClose} className="flex size-11 items-center justify-center"><X /></button>
        </div>
        <ul className="mt-4 border-y border-[var(--color-line)] py-2">
          {PAGES.map(([id, label]) => <li key={id}><button type="button" onClick={() => goto(id)} className="flex min-h-[48px] w-full items-center justify-between text-lg">{label}<ChevronRight className="size-4 text-stone-400" /></button></li>)}
        </ul>
        <p className="mt-4 text-xs font-semibold text-stone-500">Danh mục</p>
        <ul>
          {MENU_GROUPS.map((g) => (
            <li key={g.id}><button type="button" aria-current={g.id === activeGroup || undefined} onClick={() => { goto('home'); onSelectGroup(g.id); }} className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-2 text-sm ${g.id === activeGroup ? 'bg-[var(--color-bronze-soft)] font-semibold' : ''}`}>
              {g.label.split(' (')[0]}<span className="text-stone-400">{g.id === 'all' ? DEMO_CATALOG.length : DEMO_CATALOG.filter((i) => i.groupId === g.id).length}</span></button></li>
          ))}
        </ul>
        <button type="button" onClick={() => goto('booking')} className="mt-auto min-h-[48px] rounded-full bg-[#18181b] font-semibold text-white">Đặt lịch tại nhà</button>
      </div>
    </dialog>
  );
}
