import { useTranslations } from 'next-intl';
import type { CaseCardData } from '@/lib/cases/types';
import CaseCard from './CaseCard';

export default function OtherCases({ cases }: { cases: CaseCardData[] }) {
  const t = useTranslations('cases');

  if (!cases.length) return null;

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold tracking-tight">{t('otherTitle')}</h2>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c) => (
          <CaseCard key={c.slug} item={c} />
        ))}
      </div>
    </section>
  );
}
