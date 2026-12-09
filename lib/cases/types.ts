// чистые типы без доступа к fs — безопасно импортировать из клиентских компонентов
export type CaseVerdict = 'good' | 'bad';

export type CaseCardData = {
  slug: string;
  draft: boolean;
  title: string;
  subtitle?: string;
  priceEur?: number;
  verdict?: CaseVerdict;
  cover: string | null;
  photoCount: number;
};

export type CaseDetailData = CaseCardData & {
  inspectedAt?: string;
  verdictText?: string;
  result?: string;
  negotiation?: string;
  specs: Array<{ label: string; value: string }>;
  galleryPhotos: string[];
};
