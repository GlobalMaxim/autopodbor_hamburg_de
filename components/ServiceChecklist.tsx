'use client';

import { useId, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';

// общий чек-лист для /services/* (страницы "Проверка авто" и "Подбор авто"): аккордеон.
// Пункт вида "Название — описание": название всегда видно, описание раскрывается по нажатию на строку.
// Пункт без " — " описания не имеет и остаётся обычной строкой без стрелки.
// components/Diagnostics.tsx не трогает.

function splitItem(text: string): { lead: string; description: string | null } {
  const dashIndex = text.indexOf(' — ');
  if (dashIndex === -1) return { lead: text, description: null };
  // после тире описание идёт со строчной буквы; отдельным абзацем оно должно начинаться с заглавной
  const raw = text.slice(dashIndex + 3).trim();
  const description = raw ? raw.charAt(0).toLocaleUpperCase() + raw.slice(1) : null;
  return { lead: text.slice(0, dashIndex), description };
}

// иконки по порядку пунктов: кузов, двигатель, тест-драйв, электроника, пробег; дальше — галочка
const ICONS: ReactNode[] = [
  <>
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <path d="M9 17h6" />
    <circle cx="17" cy="17" r="2" />
  </>,
  <>
    <path d="M9 5h6M12 5v3" />
    <path d="M7 8h9l3 3v6l-2 2H9l-2-2z" />
    <path d="M3 11v5M3 13.5h4" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2" />
    <path d="M3 12h7M14 12h7M12 14v7" />
  </>,
  <>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </>,
  <>
    <path d="m12 14 4-4" />
    <path d="M3.3 19a10 10 0 1 1 17.4 0" />
  </>
];
const CHECK_ICON: ReactNode = <path d="M20 6 9 17l-5-5" />;

function CheckBadge({ index }: { index: number }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-paper">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
        aria-hidden
      >
        {ICONS[index] ?? CHECK_ICON}
      </svg>
    </span>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 motion-reduce:transition-none ${
        open ? 'rotate-180' : ''
      }`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function ServiceChecklist({ items }: { items: string[] }) {
  const t = useTranslations('services');
  const baseId = useId();
  const parsed = items.map(splitItem);
  const expandable = parsed.map((p, i) => (p.description ? i : -1)).filter((i) => i !== -1);

  const [open, setOpen] = useState<Set<number>>(new Set());
  const allOpen = expandable.length > 0 && expandable.every((i) => open.has(i));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(expandable));

  return (
    <div className="mt-4">
      <ul className="divide-y divide-line border-y border-line">
        {parsed.map(({ lead, description }, i) => {
          if (!description) {
            return (
              <li key={items[i]} className="flex min-h-[52px] items-center gap-3 py-3">
                <CheckBadge index={i} />
                <strong className="font-semibold text-paper">{lead}</strong>
              </li>
            );
          }

          const isOpen = open.has(i);
          const panelId = `${baseId}-panel-${i}`;
          const buttonId = `${baseId}-button-${i}`;

          return (
            <li key={items[i]}>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="-mx-2 flex min-h-[52px] w-[calc(100%+1rem)] items-center gap-3 rounded-lg px-2 py-3 text-left transition-colors hover:bg-surface-2/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
              >
                <CheckBadge index={i} />
                <strong className="flex-1 font-semibold text-paper">{lead}</strong>
                <Chevron open={isOpen} />
              </button>

              {/* плавная высота: ряд сетки 0fr → 1fr; закрытое содержимое недоступно для фокуса и чтения */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 pl-11 pr-2 leading-relaxed text-paper">{description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {expandable.length > 0 && (
        <div className="mt-2 flex justify-center">
          {/* ссылка-текст, как «Показать все» у видео: акцентный цвет, подчёркивание видно всегда, зона нажатия 44px */}
          <button
            type="button"
            onClick={toggleAll}
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 text-base font-semibold text-accent underline decoration-accent/40 decoration-2 underline-offset-[6px] transition-colors hover:text-accent-strong hover:decoration-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {allOpen ? t('collapseAll') : t('expandAll')}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${
                allOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
              }`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
