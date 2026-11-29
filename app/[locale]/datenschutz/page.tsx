import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/Breadcrumbs';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('datenschutz.title') };
}

export default async function DatenschutzPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <Breadcrumbs items={[{ label: 'Datenschutz' }]} />
      <h1 className="text-4xl font-semibold tracking-tight">Datenschutz</h1>
      <p className="mt-6 text-muted">
        Политика конфиденциальности. Текст готовится с учётом GDPR и реальных
        сервисов аналитики (PostHog, Sentry).
      </p>
    </div>
  );
}
