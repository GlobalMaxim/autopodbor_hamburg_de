import Hero from '@/components/Hero';
import BrandMarquee from '@/components/BrandMarquee';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import CasesPreview from '@/components/CasesPreview';
import Reviews from '@/components/Reviews';
import { setRequestLocale } from 'next-intl/server';
import { getAllCases } from '@/lib/cases';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const cases = getAllCases(locale as 'ru' | 'de' | 'uk');

  return (
    <>
      <Hero />
      <BrandMarquee />
      <Services />
      <HowItWorks showMoreLink />
      {/* TODO: секция «Что проверяем при осмотре» временно скрыта с главной */}
      <Reviews />
      <CasesPreview cases={cases} />
    </>
  );
}
