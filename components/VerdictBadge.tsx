import { useTranslations } from 'next-intl';
import type { Verdict } from '@/lib/content';

// плашка вердикта поверх фото: полупрозрачная белая подложка, яркая рамка и жирный цветной текст
const STYLES = {
  good: 'border-good text-good',
  warn: 'border-warn text-warn',
  bad: 'border-accent text-accent'
} as const;

function Icon({ verdict, small }: { verdict: Verdict; small?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${small ? 'h-3 w-3' : 'h-3.5 w-3.5'}`}
    >
      {verdict === 'good' ? <path d="M20 6 9 17l-5-5" /> : verdict === 'bad' ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M12 7v6M12 17h.01" />}
    </svg>
  );
}

export default function VerdictBadge({ verdict, compact = false }: { verdict: Verdict; compact?: boolean }) {
  const t = useTranslations('verdicts');

  return (
    <span
      className={`inline-flex items-center rounded-full border-2 bg-white/85 font-bold shadow-sm backdrop-blur-sm ${
        compact ? 'gap-1 px-2 py-0.5 text-[11px]' : 'gap-1.5 px-3 py-1 text-[13px]'
      } ${STYLES[verdict]}`}
    >
      <Icon verdict={verdict} small={compact} />
      {t(verdict)}
    </span>
  );
}
