import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { CaseCardData } from '@/lib/cases/types';
import { formatPriceEur } from '@/lib/reports/types';
import VerdictBadge from '@/components/VerdictBadge';
import { CameraIcon } from '@/components/reports/icons';

export default function CaseCard({ item, compact = false }: { item: CaseCardData; compact?: boolean }) {
  const t = useTranslations('cases');

  return (
    <Link
      href={`/cases/${item.slug}`}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_50px_-20px_rgba(233,32,49,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.cover ? (
          <Image
            unoptimized
            src={item.cover}
            alt={item.title}
            fill
            sizes={compact ? '(max-width: 640px) 50vw, 25vw' : '(max-width: 768px) 84vw, 33vw'}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-2 text-muted">
            <CameraIcon className="h-8 w-8" />
          </div>
        )}
        {item.verdict && (
          <div className={`absolute ${compact ? 'left-2 top-2' : 'left-3 top-3'}`}>
            <VerdictBadge verdict={item.verdict} compact={compact} />
          </div>
        )}
        {item.photoCount > 0 && (
          <div
            className={`absolute flex items-center gap-1.5 rounded-full bg-paper/70 font-medium text-white ${
              compact ? 'bottom-2 left-2 px-2 py-1 text-[11px]' : 'bottom-3 left-3 px-3 py-1.5 text-xs'
            }`}
          >
            <CameraIcon className="h-3 w-3" />
            {t('cardBadge', { photos: item.photoCount })}
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-3' : 'p-5'}`}>
        <div className={compact ? 'line-clamp-2 text-sm font-semibold leading-snug' : 'text-lg font-semibold'}>
          {item.title}
        </div>
        {!compact && item.subtitle && <div className="mt-1 text-sm text-muted">{item.subtitle}</div>}
        {item.priceEur && (
          <div className={`mt-auto font-semibold text-accent ${compact ? 'pt-2 text-sm' : 'pt-3 text-base'}`}>
            {formatPriceEur(item.priceEur)}
          </div>
        )}
      </div>
    </Link>
  );
}
