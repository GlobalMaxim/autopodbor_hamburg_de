import { useTranslations } from 'next-intl';
import type { CaseCardData } from '@/lib/cases/types';
import CasesCarousel from './CasesCarousel';

export default function OtherCases({ cases }: { cases: CaseCardData[] }) {
  const t = useTranslations('cases');

  if (!cases.length) return null;

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold tracking-tight">{t('otherTitle')}</h2>
      <CasesCarousel cases={cases} limit={cases.length} variant="wide" />
    </section>
  );
}
