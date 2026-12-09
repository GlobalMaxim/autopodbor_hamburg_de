'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { CaseCardData } from '@/lib/cases/types';
import CaseCard from './CaseCard';

// лента кейсов: на телефоне — свайп с «выглядывающей» следующей карточкой и точками,
// от md — сетка из 3 колонок. Используется на главной и на странице видеоотчётов.
export default function CasesCarousel({ cases, limit = 3 }: { cases: CaseCardData[]; limit?: number }) {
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

  if (!items.length) return null;

  return (
    <>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-6 pt-1 md:mx-0 md:mt-10 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:pt-0"
      >
        {items.map((item) => (
          <div key={item.slug} className="flex basis-[84%] shrink-0 snap-start md:basis-auto md:shrink">
            <CaseCard item={item} />
          </div>
        ))}
        {/* хвостовой отступ, чтобы последняя карточка не прилипала к правому краю экрана */}
        <div aria-hidden className="w-2 shrink-0 md:hidden" />
      </div>

      <div className="mt-1 flex items-center justify-between md:hidden">
        <div className="flex items-center gap-1.5" aria-hidden>
          {items.map((item, i) => (
            <span
              key={item.slug}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-accent' : 'w-1.5 bg-line'
              }`}
            />
          ))}
        </div>
        <Link href="/cases" className="-mr-2 inline-flex min-h-11 items-center px-2 text-sm font-medium text-accent">
          {t('ctaCases')} →
        </Link>
      </div>
    </>
  );
}
