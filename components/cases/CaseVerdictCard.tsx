import { useTranslations } from 'next-intl';
import type { CaseVerdict } from '@/lib/cases/types';

// карточка итога: белая, с яркой полосой сверху цвета вердикта, залитая иконка, крупное слово вердикта
const BAR = {
  good: 'bg-good',
  bad: 'bg-accent'
} as const;

const ICON_STYLES = {
  good: 'bg-good text-white',
  bad: 'bg-accent text-white'
} as const;

const TEXT_STYLES = {
  good: 'text-good',
  bad: 'text-accent'
} as const;

function VerdictIcon({ verdict }: { verdict: CaseVerdict }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {verdict === 'good' ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
    </svg>
  );
}

// любая из частей (вердикт, текст) может отсутствовать
export default function CaseVerdictCard({ verdict, text }: { verdict?: CaseVerdict; text?: string }) {
  const t = useTranslations('cases');
  const tv = useTranslations('verdicts');

  if (!verdict && !text) return null;

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className={`h-1.5 ${verdict ? BAR[verdict] : 'bg-line'}`} aria-hidden />
      <div className="p-5 md:p-7">
        <div className="flex items-start gap-4">
          {verdict && (
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full md:h-14 md:w-14 ${ICON_STYLES[verdict]}`}
            >
              <VerdictIcon verdict={verdict} />
            </span>
          )}
          <div className="min-w-0">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5b6166] md:text-sm">
              {t('verdictTitle')}
            </h2>
            {verdict && (
              <div className={`mt-1 text-2xl font-bold tracking-tight md:text-3xl ${TEXT_STYLES[verdict]}`}>
                {tv(verdict)}
              </div>
            )}
          </div>
        </div>
        {text && <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-paper md:text-[17px]">{text}</p>}
      </div>
    </section>
  );
}
