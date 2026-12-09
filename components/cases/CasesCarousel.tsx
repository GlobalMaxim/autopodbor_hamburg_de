'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { CaseCardData } from '@/lib/cases/types';
import CaseCard from './CaseCard';

// лента кейсов: на телефоне — свайп с «выглядывающей» следующей карточкой и точками,
// от md — сетка из 3 колонок. Используется на главной и на странице видеоотчётов.
export default function CasesCarousel({
  cases,
  limit = 3,
  variant = 'grid'
}: {
  cases: CaseCardData[];
  limit?: number;
  // grid — на десктопе сетка из 3 колонок (главная); strip — лента компактных карточек на всех экранах
  variant?: 'grid' | 'strip';
}) {
  const strip = variant === 'strip';
  const t = useTranslations('common');
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = cases.slice(0, limit);

  // индекс активного кейса по положению скролла: ближайшая карточка к левому краю ленты
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const slides = (Array.from(el.children) as HTMLElement[]).slice(0, items.length);
    const origin = slides[0]?.offsetLeft ?? 0;
    let nearest = 0;
    let min = Infinity;
    slides.forEach((slide, i) => {
      const dist = Math.abs(slide.offsetLeft - origin - el.scrollLeft);
      if (dist < min) {
        min = dist;
        nearest = i;
      }
    });
    setActive(nearest);
  };

  // scrollend срабатывает после доводки до snap-позиции, когда обычный scroll уже не приходит
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scrollend', onScroll);
    return () => el.removeEventListener('scrollend', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.children[0] as HTMLElement | undefined;
    const step = (slide?.offsetWidth ?? 260) + 12;
    el.scrollBy({ left: dir * step * 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  if (!items.length) return null;

  return (
    <>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className={
          strip
            ? 'no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-3 pt-1 md:mx-0 md:scroll-pl-0 md:px-0'
            : 'no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-6 pt-1 md:mx-0 md:mt-10 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:pt-0'
        }
      >
        {items.map((item) => (
          <div
            key={item.slug}
            className={`flex shrink-0 snap-start ${
              strip ? 'basis-[68%] sm:basis-[240px] lg:basis-[260px]' : 'basis-[84%] md:shrink md:basis-auto'
            }`}
          >
            <CaseCard item={item} />
          </div>
        ))}
        {/* хвостовой отступ, чтобы последняя карточка не прилипала к правому краю экрана */}
        <div aria-hidden className={`w-2 shrink-0 ${strip ? 'md:hidden' : 'md:hidden'}`} />
      </div>

      <div className={`mt-1 flex items-center justify-between ${strip ? '' : 'md:hidden'}`}>
        <div className={`flex items-center gap-1.5 ${strip ? 'md:hidden' : ''}`} aria-hidden>
          {items.map((item, i) => (
            <span
              key={item.slug}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-accent' : 'w-1.5 bg-line'
              }`}
            />
          ))}
        </div>
        {strip && (
          <div className="hidden items-center gap-2 md:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollByPage(dir)}
                aria-label={dir === -1 ? t('prev') : t('next')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className={`h-4 w-4 ${dir === -1 ? 'rotate-90' : '-rotate-90'}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            ))}
          </div>
        )}
        <Link href="/cases" className="-mr-2 inline-flex min-h-11 items-center px-2 text-sm font-medium text-accent">
          {t('ctaAllCases')} →
        </Link>
      </div>
    </>
  );
}
