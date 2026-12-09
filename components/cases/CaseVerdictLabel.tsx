import { useTranslations } from 'next-intl';
import type { CaseVerdict } from '@/lib/cases/types';

// контурная плашка: прозрачный фон, рамка, текст и иконка одного цвета
const STYLES = {
  good: 'border-good text-good',
  bad: 'border-accent text-accent'
} as const;

// вердикт под заголовком: иконка + текст, смысл не держится только на цвете
export default function CaseVerdictLabel({ verdict }: { verdict: CaseVerdict }) {
  const t = useTranslations('verdicts');

  return (
    <div
      role="status"
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border-2 bg-transparent px-5 text-base font-semibold md:min-h-12 md:text-lg ${STYLES[verdict]}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0 md:h-[22px] md:w-[22px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {verdict === 'good' ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
      </svg>
      {t(verdict)}
    </div>
  );
}
