import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getAllCases, hasPublishedCases } from '@/lib/cases';
import CaseCard from '@/components/cases/CaseCard';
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
  const items = getAllCases(locale as 'ru' | 'de' | 'uk');

  return (
    <PageContainer>
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ label: t('nav.cases') }]} />
        <h1 className="text-4xl font-semibold tracking-tight">{t('nav.cases')}</h1>
        <p className="mt-3 max-w-2xl text-muted">{c('intro')}</p>

        {items.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <CaseCard key={item.slug} item={item} />
            ))}
          </div>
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
      </div>
    </PageContainer>
  );
}
