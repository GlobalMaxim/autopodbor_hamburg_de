import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getReviewVideos } from '@/lib/reports';
import { socials } from '@/lib/content';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageContainer from '@/components/PageContainer';
import ReviewsHeader from '@/components/reviews/ReviewsHeader';
import ReviewsVideos from '@/components/ReviewsVideos';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('reviews.title') };
}

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as 'ru' | 'de' | 'uk';

  const t = await getTranslations('common');
  const tr = await getTranslations('reviewsPage');
  const videos = getReviewVideos(loc);
  const tiktokUrl = socials.find((s) => s.platform === 'tiktok' && s.enabled)?.url ?? 'https://www.tiktok.com/@auto.hamburg.de';

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: t('nav.reviews') }]} />
      <ReviewsHeader tiktokUrl={tiktokUrl} />

      {videos.length === 0 ? (
        <p className="mt-10 text-muted">{tr('empty')}</p>
      ) : (
        <div className="mt-10">
          <ReviewsVideos videos={videos} />
        </div>
      )}
    </PageContainer>
  );
}
