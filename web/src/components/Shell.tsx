import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { DEMO_CATALOG, MENU_GROUPS, type MenuGroupId } from '../data/demoCatalog';
import { Chat } from './community';

export function Circles({ onPick }: { onPick: (g: MenuGroupId) => void }) {
  return (
    <section aria-labelledby="featured-heading" className="scroll-mt-32">
      <h2 id="featured-heading" className="font-display text-2xl font-semibold">Chọn theo vị trí</h2>
      <div className="mt-3 flex gap-4 overflow-x-auto pb-2 sm:justify-between">
        {MENU_GROUPS.filter((g) => g.id !== 'all').map((g) => {
          const img = DEMO_CATALOG.find((i) => i.groupId === g.id && !i.imageUrl.startsWith('data:'))?.imageUrl;
          return (
            <button key={g.id} type="button" onClick={() => onPick(g.id)} className="group w-20 shrink-0 text-center sm:w-28">
              <span className="block aspect-square overflow-hidden rounded-full border border-[var(--color-line)] bg-[var(--color-bronze-soft)]">
                {img ? <img src={img} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-110" /> : <span className="flex size-full items-center justify-center font-display text-3xl text-[var(--color-bronze)]">{g.label[0]}</span>}
              </span>
              <span className="mt-2 block text-xs font-semibold leading-tight">{g.label.split(' (')[0]}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

const SETS: [string, string, string[]][] = [
  ['Tối giản', 'Hai vị trí dịu trên tai', ['svc-lobe-basic', 'svc-upper-lobe']],
  ['Phối vành tai', 'Lobe, helix và conch', ['svc-lobe-basic', 'svc-helix', 'svc-conch']],
  ['Cá tính', 'Helix, tragus và khoen', ['svc-helix', 'svc-tragus', 'prd-hoop']],
  ['Dải vành tai', 'Forward helix, helix và flat', ['svc-forward-helix', 'svc-helix', 'svc-flat']],
  ['Trong tai', 'Daith, rook và tragus', ['svc-daith', 'svc-rook', 'svc-tragus']],
  ['Đính đá lấp lánh', 'Lobe, conch, nụ CZ và khoen đá', ['svc-lobe-basic', 'svc-conch', 'prd-stud-cz', 'prd-hoop-stone']],
];
const save = (ids: string[]) => {
  try {
    const now: string[] = JSON.parse(localStorage.getItem('pfh-fav') ?? '[]');
    localStorage.setItem('pfh-fav', JSON.stringify([...new Set([...now, ...ids])]));
  } catch { return; }
  dispatchEvent(new Event('pfh-fav'));
  document.querySelector('[aria-label="Bộ phối của bạn"]')?.scrollIntoView({ behavior: 'smooth' });
};

export function Sets() {
  return (
    <section id="phoi-tai" className="mt-10 scroll-mt-28">
      <h2 className="font-display text-2xl font-semibold">Gợi ý phối tai</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {SETS.map(([name, note, ids]) => {
          const list = DEMO_CATALOG.filter((i) => ids.includes(i.id));
          return (
            <div key={name} className="rounded-2xl border border-[var(--color-line)] bg-white p-4 text-sm">
              <b className="font-display text-xl">{name}</b><p className="text-stone-600">{note}</p>
              <p className="my-2 font-semibold">{list.reduce((n, i) => n + i.priceVnd, 0).toLocaleString('vi-VN')}đ</p>
              <button type="button" onClick={() => save(ids)} className="min-h-[44px] rounded-full border border-[#18181b] px-4 font-semibold">Thêm cả bộ</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ChatBubble({ hide }: { hide: boolean }) {
  const [open, setOpen] = useState(false);
  if (hide) return null;
  return (
    <>
      {open && <div className="chat-panel"><Chat /></div>}
      <button type="button" className="chat-fab" aria-expanded={open} aria-label={open ? 'Đóng chat' : 'Nhắn tin với tiệm'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <MessageCircle />}
      </button>
    </>
  );
}
