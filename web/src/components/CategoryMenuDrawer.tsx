import { useEffect, useRef } from 'react';
import { ChevronRight, Sparkles, X } from 'lucide-react';
import { MENU_GROUPS, type MenuGroupId } from '../data/demoCatalog';

interface CategoryMenuDrawerProps {
  open: boolean;
  activeGroup: MenuGroupId;
  openerRef?: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onSelectGroup: (groupId: MenuGroupId) => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CategoryMenuDrawer({
  open,
  activeGroup,
  openerRef,
  onClose,
  onSelectGroup,
}: CategoryMenuDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousActiveRef.current =
      openerRef?.current ?? (document.activeElement as HTMLElement | null);

    // Move focus inside the dialog on open
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const container = drawerRef.current;
        if (!container) return;

        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !container.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = prevOverflow;

      // Return focus to opener on every close path
      const target = openerRef?.current ?? previousActiveRef.current;
      window.requestAnimationFrame(() => {
        target?.focus();
      });
    };
  }, [open, onClose, openerRef]);

  if (!open) return null;

  const sections = ['Vị trí xỏ khuyên', 'Khuyên & Chăm sóc'] as const;

  return (
    <div
      className="animate-pfh-backdrop fixed inset-0 z-50 flex bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu nhóm dịch vụ"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="animate-pfh-drawer-left flex h-full w-[86vw] max-w-sm flex-col bg-[#F8F6F2] shadow-2xl focus:outline-none"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-white px-5 py-4">
          <div>
            <p className="font-display text-xl font-semibold text-[#18181B]">
              Piercing From Home
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-bronze)]">
              Danh mục theo vị trí · Demo B1
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng menu nhóm"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Nhóm dịch vụ và sản phẩm">
          {sections.map((section) => (
            <div key={section} className="mb-6">
              <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                {section}
              </p>
              <ul className="space-y-1.5">
                {MENU_GROUPS.filter((g) => g.section === section).map((group) => {
                  const selected = activeGroup === group.id;
                  return (
                    <li key={group.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectGroup(group.id);
                          onClose();
                        }}
                        className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] active:scale-[0.99] ${
                          selected
                            ? 'border-[#18181B] bg-[#18181B] text-white'
                            : 'border-transparent bg-white text-[#18181B] hover:border-[var(--color-line)]'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <span className="block text-sm font-semibold">
                            {group.label}
                          </span>
                          <span
                            className={`block truncate text-xs ${
                              selected ? 'text-stone-300' : 'text-stone-500'
                            }`}
                          >
                            {group.subtitle}
                          </span>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${
                            selected ? 'text-amber-200' : 'text-stone-400'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-[var(--color-line)] bg-white px-5 py-4 text-xs text-stone-600">
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze)]" />
            <p className="leading-relaxed">
              Bản <strong>Demo B1</strong> chỉ minh họa điều hướng và giỏ hàng mẫu.
              Độc lập Google/Supabase, chưa tạo đơn hay thanh toán thật.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
