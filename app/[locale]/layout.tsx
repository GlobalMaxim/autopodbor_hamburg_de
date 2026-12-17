import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Inter, Manrope } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/siteUrl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RouteProgress from '@/components/RouteProgress';
import ScrollTopButton from '@/components/ScrollTopButton';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });
const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const brand = 'AutoPodbor Hamburg';

  return {
    metadataBase: new URL(SITE_URL),
    // default — для главной (template не действует на page.tsx того же сегмента), template — для вложенных страниц
    title: { default: `${t('home.title')} | ${brand}`, template: `%s | ${brand}` },
    description:
      'Проверка и диагностика, сопровождение сделки, номерные знаки, помощь со страховкой, доставка. Видеоотчет по каждому авто.'
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${manrope.variable}`}>
      <body className="bg-ink font-sans text-paper antialiased">
        <NextIntlClientProvider messages={messages}>
          <RouteProgress />
          <Header locale={locale} />
          {/* шапка fixed на мобильных (<768px) — компенсируем её высоту здесь, один раз, а не на каждой странице.
              На десктопе шапка sticky и сама резервирует место в потоке, доп. отступ не нужен. */}
          <main className="pt-14 md:pt-0">{children}</main>
          <Footer />
          <ScrollTopButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
