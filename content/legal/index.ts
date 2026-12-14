import type { Locale } from '@/i18n/routing';
import { de } from './de';
import { ru } from './ru';
import { uk } from './uk';
import type { LegalContent } from './types';

const content: Record<Locale, LegalContent> = { de, ru, uk };

export function getLegal(locale: string): LegalContent {
  return content[locale as Locale] ?? de;
}
