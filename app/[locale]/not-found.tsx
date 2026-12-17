'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import PageContainer from '@/components/PageContainer';

const BUTTON =
  'inline-flex min-h-11 items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition-colors';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <PageContainer className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p aria-hidden="true" className="text-7xl font-bold tracking-tight text-accent sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t('title')}</h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted">{t('text')}</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href="/" className={`${BUTTON} bg-accent text-white hover:bg-accent-strong`}>
          {t('home')}
        </Link>
        <Link href="/contacts" className={`${BUTTON} border border-line bg-surface text-paper hover:bg-surface-2`}>
          {t('contacts')}
        </Link>
      </div>
    </PageContainer>
  );
}
