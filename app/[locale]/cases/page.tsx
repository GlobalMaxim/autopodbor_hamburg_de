import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getAllCases, hasPublishedCases } from '@/lib/cases';
import CasesGrid from '@/components/cases/CasesGrid';
import CasesCarousel from '@/components/cases/CasesCarousel';
import { getAllReports } from '@/lib/reports';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageContainer from '@/components/PageContainer';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('cases.title'), robots: { index: hasPublishedCases() } };
}

export default async function CasesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('common');
  const c = await getTranslations('cases');
  const vr = await getTranslations('videoReports');
  const items = getAllCases(locale as 'ru' | 'de' | 'uk');
  const reports = getAllReports(locale as 'ru' | 'de' | 'uk');

  return (
    <PageContainer>
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ label: t('nav.cases') }]} />
        <h1 className="text-4xl font-semibold tracking-tight">{t('nav.cases')}</h1>
        <p className="mt-3 max-w-2xl text-muted">{c('intro')}</p>

        {items.length > 0 ? (
          <CasesGrid items={items} />
        ) : (
          <div className="mt-10">
            <p className="max-w-2xl text-muted">{c('emptyTitle')}</p>
            <Link
              href="/contacts"
              className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-accent-strong active:scale-95"
            >
              {t('ctaDiscuss')}
            </Link>
          </div>
        )}

        {/* рекомендация: примеры видеоотчётов, оформлена так же, как кейсы на странице видеоотчётов */}
        {items.length > 0 && reports.length > 0 && (
          <section className="mt-16 border-t border-line pt-8" aria-labelledby="reports-strip-title">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">{vr('casesEyebrow')}</p>
            <h2 id="reports-strip-title" className="mt-1 text-xl font-semibold tracking-tight">
              {c('reportsTitle')}
            </h2>
            <CasesCarousel reports={reports} limit={reports.length} variant="strip" />
          </section>
        )}
      </div>
    </PageContainer>
  );
}
