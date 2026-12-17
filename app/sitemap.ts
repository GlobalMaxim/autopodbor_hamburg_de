import type { MetadataRoute } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { getAllCaseSlugs, hasPublishedCases } from '@/lib/cases';
import { getAllReportSlugs, hasPublishedReports } from '@/lib/reports';
import { SITE_URL } from '@/lib/siteUrl';

// /prices сюда не добавляем: страница скрыта и отдаёт 404.
// Новую обычную страницу нужно вписать в этот список; кейсы и видеоотчёты подхватываются сами.
const STATIC_PATHS = [
  '',
  '/services/check',
  '/services/pick',
  '/how-it-works',
  '/about',
  '/reviews',
  '/contacts',
  '/impressum',
  '/datenschutz'
];

function url(locale: Locale, path: string): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  return `${SITE_URL}${prefix}${path}`;
}

// по записи на каждый язык, в каждой — ссылки на все языковые версии (hreflang)
function entries(path: string): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, url(locale, path)])),
    'x-default': url(routing.defaultLocale, path)
  };

  return routing.locales.map((locale) => ({ url: url(locale, path), alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    // разделы без опубликованных материалов закрыты от индексации (noindex) — в карту не кладём
    ...(hasPublishedCases() ? ['/cases', ...getAllCaseSlugs().map((slug) => `/cases/${slug}`)] : []),
    ...(hasPublishedReports()
      ? ['/video-reports', ...getAllReportSlugs().map((slug) => `/video-reports/${slug}`)]
      : [])
  ];

  return paths.flatMap(entries);
}
