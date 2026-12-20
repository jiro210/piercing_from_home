import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { HeroSlide, MenuGroupId } from '../data/demoCatalog';

interface HeroSliderProps {
  slides: HeroSlide[];
  onSelectGroup: (groupId: MenuGroupId) => void;
}

const SLIDE_DURATION_MS = 5200;

export function HeroSlider({ slides, onSelectGroup }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) setIsPaused(true);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || slides.length <= 1) return;
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [cycleKey, index, isPaused, prefersReducedMotion, slides.length]);

  const active = slides[index];
  const goTo = (nextIndex: number) => {
    setIndex(nextIndex);
    setCycleKey((k) => k + 1);
  };
  const goPrev = () => goTo((index - 1 + slides.length) % slides.length);
  const goNext = () => goTo((index + 1) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Bộ ảnh nổi bật studio"
      className="relative overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[#18181B] text-white shadow-sm"
    >
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
        {slides.map((slide, i) => (
          <img
            key={slide.id}
            src={slide.imageUrl}
            alt={slide.imageAlt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              i === index
                ? 'opacity-100 scale-[1.03]'
                : 'pointer-events-none opacity-0 scale-100'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />

        {/* Content with staggered entrance (adapted from lucian-uxui-prompt #216, MIT) */}
        <div
          key={`copy-${active.id}-${cycleKey}`}
          className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10"
        >
          <div className="max-w-xl">
            <span
              style={{ animationDelay: '60ms' }}
              className="animate-pfh-hero-rise inline-block rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-amber-100 backdrop-blur-sm"
            >
              {active.eyebrow}
            </span>
            <h1
              style={{ animationDelay: '150ms' }}
              className="animate-pfh-hero-rise font-display mt-2.5 text-2xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              {active.title}
            </h1>
            <p
              style={{ animationDelay: '240ms' }}
              className="animate-pfh-hero-rise mt-2 hidden text-sm leading-relaxed text-stone-200 sm:block"
            >
              {active.description}
            </p>
            <div
              style={{ animationDelay: '320ms' }}
              className="animate-pfh-hero-rise mt-4 flex flex-wrap items-center gap-2.5"
            >
              <button
                type="button"
                onClick={() => onSelectGroup(active.targetGroup)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 text-xs font-semibold text-[#18181B] transition hover:bg-stone-100 active:scale-95"
              >
                {active.ctaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5 sm:right-5 sm:top-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Ảnh trước"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/65 active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Tiếp tục tự động chuyển ảnh' : 'Tạm dừng chuyển ảnh'}
            aria-pressed={isPaused}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/65 active:scale-95"
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Ảnh tiếp theo"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/65 active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dots */}
        <div
          className="absolute bottom-4 right-4 hidden items-center gap-1.5 sm:flex sm:bottom-6 sm:right-6"
          aria-label="Chỉ số ảnh"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Chuyển đến ảnh ${i + 1}: ${slide.title}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-7 bg-white' : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Auto-play progress line synced with timeout cycleKey */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20"
          >
            <div
              key={`${active.id}-${cycleKey}-${isPaused ? 'paused' : 'play'}`}
              style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
              className={`h-full w-full bg-amber-200/90 ${
                isPaused ? 'opacity-40' : 'animate-pfh-progress'
              }`}
            />
          </div>
        )}
      </div>

      {/* Mobile Dots Bar */}
      <div className="flex items-center justify-between bg-[#18181B] px-4 py-2 text-[11px] text-stone-300 sm:hidden">
        <span>
          Ảnh {index + 1}/{slides.length}{' '}
          {isPaused ? '(Đã tạm dừng)' : '(Tự động chuyển)'}
        </span>
        <div className="flex items-center gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Chọn ảnh ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-5 bg-white' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
