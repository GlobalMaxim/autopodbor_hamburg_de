import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { CaseCardData } from '@/lib/cases/types';
import CasesCarousel from './cases/CasesCarousel';

export default function CasesPreview({ cases }: { cases: CaseCardData[] }) {
  const t = useTranslations('common');
  const c = useTranslations('cases');

  if (!cases.length) return null;

  return (
    <section className="relative border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="inline-block">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                {t('nav.cases')}
              </h2>
              <div className="mt-3 h-[3px] w-full bg-gradient-to-r from-accent to-transparent" />
            </div>
            <p className="mt-3 max-w-xl text-muted">{c('intro')}</p>
          </div>
          <Link
            href="/cases"
            className="hidden whitespace-nowrap text-sm text-accent hover:underline md:block"
          >
            {t('ctaCases')} →
          </Link>
        </div>

        <CasesCarousel cases={cases} />
      </div>
    </section>
  );
}
