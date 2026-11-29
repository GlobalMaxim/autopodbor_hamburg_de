import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import HowItWorks from '@/components/HowItWorks';
import HowItWorksChoice from '@/components/HowItWorksChoice';
import ReportShowcase from '@/components/ReportShowcase';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageContainer from '@/components/PageContainer';
import { fetchReportTopics } from '@/lib/api';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('how.title') };
}

export default async function HowItWorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('how');
  const tCommon = await getTranslations('common');
  const topics = await fetchReportTopics();

  return (
    <div className="bg-surface pt-10">
      <PageContainer className="pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Breadcrumbs items={[{ label: tCommon('nav.how') }]} />
          <h1 className="text-4xl font-semibold tracking-tight">{t('title')}</h1>
          <p className="mt-4 text-muted">{t('intro')}</p>
        </div>
      </PageContainer>
      <HowItWorks showTitle={false} showBorder={false} gradient />
      <HowItWorksChoice />
      {topics.length > 0 && <ReportShowcase topics={topics} />}
    </div>
  );
}
