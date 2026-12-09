import { useTranslations } from 'next-intl';
import type { Verdict } from '@/lib/content';

// плашка вердикта поверх фото: полупрозрачная белая подложка, яркая рамка и жирный цветной текст
const STYLES = {
  good: 'border-good text-good',
  warn: 'border-warn text-warn',
  bad: 'border-accent text-accent'
} as const;

function Icon({ verdict }: { verdict: Verdict }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-3.5 w-3.5 shrink-0"
    >
      {verdict === 'good' ? <path d="M20 6 9 17l-5-5" /> : verdict === 'bad' ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M12 7v6M12 17h.01" />}
    </svg>
  );
}

export default function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const t = useTranslations('verdicts');

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 bg-white/85 px-3 py-1 text-[13px] font-bold shadow-sm backdrop-blur-sm ${STYLES[verdict]}`}
    >
      <Icon verdict={verdict} />
      {t(verdict)}
    </span>
  );
}
