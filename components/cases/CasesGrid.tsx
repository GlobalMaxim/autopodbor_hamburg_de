'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { CaseCardData } from '@/lib/cases/types';
import CaseCard from './CaseCard';

type View = 'list' | 'tile';
const STORAGE_KEY = 'cases-view';

// каталог кейсов с переключателем вида: крупные карточки или компактная плитка; выбор запоминается в браузере
export default function CasesGrid({ items }: { items: CaseCardData[] }) {
  const t = useTranslations('cases');
  const [view, setView] = useState<View>('list');
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'tile') setView('tile');
    } catch {
      /* приватный режим: остаётся вид по умолчанию */
    }
  }, []);

  // переключатель нужен только на телефоне (<640px): на планшете и десктопе всегда крупные карточки
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const choose = (next: View) => {
    setView(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* не критично */
    }
  };

  const tile = phone && view === 'tile';

  const pill = (value: View, label: string, icon: React.ReactNode) => {
    const active = view === value;
    return (
      <button
        type="button"
        onClick={() => choose(value)}
        aria-pressed={active}
        className={`inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          active
            ? 'border-paper bg-paper text-white'
            : 'border-line bg-surface text-paper hover:border-paper/40'
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] shrink-0" aria-hidden>
          {icon}
        </svg>
        {label}
      </button>
    );
  };

  return (
    <>
      <div className="mt-8 sm:hidden">
        <div role="group" aria-label={t('viewLabel')} className="flex gap-2">
          {pill('list', t('viewList'), <><rect x="4" y="4" width="16" height="7" rx="1.5" /><rect x="4" y="13" width="16" height="7" rx="1.5" /></>)}
          {pill('tile', t('viewTile'), <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>)}
        </div>
      </div>

      <div
        className={`mt-4 sm:mt-10 grid ${
          tile
            ? 'grid-cols-2 gap-3'
            : 'grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {items.map((item) => (
          <CaseCard key={item.slug} item={item} compact={tile} />
        ))}
      </div>
    </>
  );
}
