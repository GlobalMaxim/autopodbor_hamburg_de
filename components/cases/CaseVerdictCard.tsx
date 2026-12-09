import { useTranslations } from 'next-intl';
import type { CaseVerdict } from '@/lib/cases/types';

const STYLES = {
  good: 'border-good/30 bg-good/10',
  bad: 'border-bad/30 bg-bad/10'
} as const;

const ICON_STYLES = {
  good: 'bg-good text-white',
  bad: 'bg-bad text-white'
} as const;

const TEXT_STYLES = {
  good: 'text-good',
  bad: 'text-bad'
} as const;

function VerdictIcon({ verdict }: { verdict: CaseVerdict }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {verdict === 'good' ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
    </svg>
  );
}

// карточка итога: метка вердикта + короткий вывод специалиста; любая из частей может отсутствовать
export default function CaseVerdictCard({ verdict, text }: { verdict?: CaseVerdict; text?: string }) {
  const t = useTranslations('cases');
  const tv = useTranslations('verdicts');

  if (!verdict && !text) return null;

  const box = verdict ? STYLES[verdict] : 'border-line bg-surface';

  return (
    <section className={`rounded-2xl border p-5 md:p-7 ${box}`}>
      <div className="flex items-start gap-4">
        {verdict && (
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${ICON_STYLES[verdict]}`}
          >
            <VerdictIcon verdict={verdict} />
          </span>
        )}
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-tight text-paper md:text-2xl">{t('verdictTitle')}</h2>
          {verdict && (
            <div className={`mt-1 text-lg font-semibold ${TEXT_STYLES[verdict]}`}>
              {tv(verdict)}
            </div>
          )}
          {text && <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-paper md:text-[17px]">{text}</p>}
        </div>
      </div>
    </section>
  );
}
