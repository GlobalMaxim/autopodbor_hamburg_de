'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { VIDEO_GRID } from './VideoCard';

// число колонок из вычисленных стилей сетки: на телефоне 2, дальше auto-fill по ширине
function countColumns(grid: HTMLElement): number {
  const tracks = getComputedStyle(grid).gridTemplateColumns;
  if (!tracks || tracks === 'none') return 0;
  return tracks.split(' ').filter(Boolean).length;
}

type Props<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  // false — показываем все (выбран конкретный чип-фильтр)
  collapsible: boolean;
};

// Сетка видео в одну строку (сколько влезает по ширине экрана) и кнопка «Показать все N».
// Видео вместе с группой остаются в плеере целиком — сворачивается только показ в сетке.
export default function CollapsibleVideoGrid<T>({ items, renderItem, collapsible }: Props<T>) {
  const t = useTranslations('videoReports');
  const gridRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  // индекс первого видео, появившегося после раскрытия, — на него переводим фокус
  const focusIndexRef = useRef<number | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const update = () => {
      const n = countColumns(grid);
      if (n > 0) setCols(n);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const index = focusIndexRef.current;
    if (!expanded || index === null) return;
    focusIndexRef.current = null;
    const target = gridRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])')[index];
    target?.focus({ preventScroll: true });
  }, [expanded]);

  const collapsed = collapsible && !expanded;
  const measured = cols !== null;
  const hasMore = collapsed && measured && items.length > cols;
  const visible = collapsed && measured ? items.slice(0, cols) : items;

  // до расчёта колонок (серверный рендер и первый кадр) прячем всё, кроме первой строки, через CSS:
  // лишние ряды получают нулевую высоту, поэтому страница не «прыгает» при гидратации
  const prePaintCollapse = collapsed && !measured ? ' [grid-auto-rows:0] gap-y-0 md:gap-y-0 overflow-hidden' : '';

  return (
    <>
      <div ref={gridRef} className={`${VIDEO_GRID}${prePaintCollapse}`}>
        {visible.map((item) => renderItem(item))}
      </div>

      {hasMore && (
        <div className="mt-3 flex justify-center">
          {/* ссылка-текст: акцентный цвет, подчёркивание видно всегда (на телефоне нет hover), зона нажатия 44px */}
          <button
            type="button"
            onClick={() => {
              focusIndexRef.current = cols;
              setExpanded(true);
            }}
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 text-base font-semibold text-accent underline decoration-accent/40 decoration-2 underline-offset-[6px] transition-colors hover:text-accent-strong hover:decoration-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t('showAllVideos', { count: items.length })}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-200 motion-reduce:transition-none group-hover:translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
