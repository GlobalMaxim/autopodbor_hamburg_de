import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleI18n = createMiddleware(routing);

// язык для тех, у кого в браузере нет ни одного из языков сайта
const FALLBACK_LOCALE = 'de';

function isSupported(value: string): boolean {
  return (routing.locales as readonly string[]).includes(value);
}

// Accept-Language: "en-US,en;q=0.9" — есть ли среди языков хоть один наш
function acceptsSiteLocale(header: string): boolean {
  return header.split(',').some((part) => isSupported(part.split(';')[0].trim().split('-')[0].toLowerCase()));
}

export default function middleware(request: NextRequest) {
  const saved = request.cookies.get('NEXT_LOCALE')?.value;
  const header = request.headers.get('accept-language');

  // Без заголовка (так ходит Googlebot) ничего не меняем: адреса без префикса остаются русскими.
  // Выбранный раньше язык (cookie) и префикс в адресе (/de, /uk) важнее этой подмены.
  if (header && !(saved && isSupported(saved)) && !acceptsSiteLocale(header)) {
    request.headers.set('accept-language', FALLBACK_LOCALE);
  }

  return handleI18n(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
