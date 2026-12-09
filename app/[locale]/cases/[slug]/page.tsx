import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllCases, getAllCaseSlugs, getCase } from '@/lib/cases';
import { formatPriceEur } from '@/lib/reports/types';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageContainer from '@/components/PageContainer';
import PhotoViewerProvider from '@/components/reports/PhotoViewerProvider';
import GalleryHeader from '@/components/reports/GalleryHeader';
import SpecsGrid from '@/components/reports/SpecsGrid';
import ReportCta from '@/components/reports/ReportCta';
import CaseReportCard from '@/components/cases/CaseReportCard';
import CaseVerdictCard from '@/components/cases/CaseVerdictCard';
import CaseVerdictLabel from '@/components/cases/CaseVerdictLabel';
import OtherCases from '@/components/cases/OtherCases';

const DATE_LOCALE: Record<string, string> = { ru: 'ru-RU', de: 'de-DE', uk: 'uk-UA' };

function formatInspectedDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[locale] ?? 'ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(iso));
}

export function generateStaticParams() {
  return getAllCaseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = getCase(slug, locale as 'ru' | 'de' | 'uk');
  if (!item) return {};

  return {
    title: item.title,
    description: item.subtitle ?? item.verdictText,
    openGraph: item.cover ? { images: [item.cover] } : undefined,
    robots: item.draft ? { index: false } : undefined
  };
}

export default async function CasePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as 'ru' | 'de' | 'uk';

  const item = getCase(slug, loc);
  if (!item) notFound();

  const t = await getTranslations('cases');
  const tCommon = await getTranslations('common');
  const other = getAllCases(loc)
    .filter((c) => c.slug !== slug)
    .slice(0, 3);

  return (
    <PhotoViewerProvider>
      <PageContainer className="py-8 md:py-12">
        <Breadcrumbs items={[{ label: tCommon('nav.cases'), href: '/cases' }, { label: item.title }]} />
        <GalleryHeader photos={item.galleryPhotos} altBase={item.title} backHref="/cases" backAria={t('backAria')} />

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            {item.inspectedAt && (
              <span className="inline-flex items-center rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                {t('inspectedOn', { date: formatInspectedDate(item.inspectedAt, locale) })}
              </span>
            )}
            <h1 className="mt-3 text-[30px] font-bold tracking-tight md:text-[44px]">{item.title}</h1>
            {item.verdict && (
              <div className="mt-4">
                <CaseVerdictLabel verdict={item.verdict} />
              </div>
            )}
            {item.subtitle && <p className="mt-3 text-muted">{item.subtitle}</p>}
          </div>

          {item.priceEur && (
            <div className="shrink-0 md:text-right">
              <div className="text-sm text-muted">{t('priceLabel')}</div>
              <div className="text-2xl font-bold text-accent">{formatPriceEur(item.priceEur)}</div>
            </div>
          )}
        </div>

        <SpecsGrid specs={item.specs} />

        <div className="mt-8 flex flex-col gap-5">
          <CaseReportCard
            sections={[
              { title: t('resultTitle'), text: item.result },
              { title: t('negotiationTitle'), text: item.negotiation }
            ]}
          />
          <CaseVerdictCard verdict={item.verdict} text={item.verdictText} />
        </div>

        <ReportCta service="check" />

        <OtherCases cases={other} />
      </PageContainer>
    </PhotoViewerProvider>
  );
}
