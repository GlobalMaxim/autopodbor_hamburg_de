import fs from 'fs';
import path from 'path';
import type { Locale } from '@/i18n/routing';
import { photosManifestSchema, type LocalizedString } from '@/lib/reports/schema';
import { caseSchema, type CaseData } from './schema';
import type { CaseCardData, CaseDetailData } from './types';

export type { CaseCardData, CaseDetailData, CaseVerdict } from './types';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'cases');
const PUBLIC_CASES_DIR = path.join(process.cwd(), 'public', 'cases');
const PHOTOS_MANIFEST_DIR = path.join(process.cwd(), 'content', 'photos', 'cases');
// адрес хранилища фото (Cloudflare R2), как у видеоотчётов; без него фото берутся из public/cases/
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? '').replace(/\/+$/, '');
const IMAGE_EXTENSIONS = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif']);

// в dev показываем черновики, в продакшен-сборке — нет
const SHOW_DRAFTS = process.env.NODE_ENV !== 'production';

function pickLocalized(locale: Locale, value: LocalizedString): string {
  if (typeof value === 'string') return value;
  return value[locale] ?? value.ru;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// адрес: название + год; если из названия нечего собрать — имя файла
function caseSlug(id: string, data: CaseData): string {
  const base = slugify(data.title);
  if (!base) return id;
  if (!data.year) return base;
  return base.endsWith(`-${data.year}`) ? base : `${base}-${data.year}`;
}

function caseTitle(data: CaseData): string {
  return data.year && !data.title.includes(data.year) ? `${data.title} ${data.year}` : data.title;
}

function naturalCompare(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function listImageFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(
      (e) =>
        e.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(e.name).toLowerCase()) &&
        !path.parse(e.name).name.endsWith('-thumb')
    )
    .map((e) => e.name)
    .sort(naturalCompare);
}

function mediaUrl(id: string, rel: string): string {
  return `${MEDIA_BASE}/cases/${id}/${rel}`;
}

function numbered(id: string, folder: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => mediaUrl(id, `${folder}/${String(i + 1).padStart(2, '0')}.webp`));
}

type ScannedPhotos = { cover: string | null; photos: string[] };

// Фото кейса готовит scripts/photos.py --cases: cover.webp, main/ (плитки шапки), common/ (остальные).
// Список берём из content/photos/cases/<id>.json (R2 при сборке не прочитать); без него сканируем public/cases/<id>/.
function scanPhotos(id: string): ScannedPhotos {
  const manifestFile = path.join(PHOTOS_MANIFEST_DIR, `${id}.json`);
  if (fs.existsSync(manifestFile)) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(fs.readFileSync(manifestFile, 'utf-8'));
    } catch (e) {
      throw new Error(`content/photos/cases/${id}.json: невалидный JSON — ${(e as Error).message}`);
    }
    const result = photosManifestSchema.safeParse(parsed);
    if (!result.success) {
      throw new Error(`content/photos/cases/${id}.json: невалидная схема — ${result.error.message}`);
    }
    const m = result.data;
    return {
      cover: m.cover ? mediaUrl(id, 'cover.webp') : null,
      photos: [...numbered(id, 'main', m.main), ...numbered(id, 'common', m.common)]
    };
  }

  const dir = path.join(PUBLIC_CASES_DIR, id);
  if (!fs.existsSync(dir)) return { cover: null, photos: [] };

  const toUrls = (sub: string) => listImageFiles(path.join(dir, sub)).map((f) => mediaUrl(id, `${sub}/${f}`));
  const coverFile = listImageFiles(dir).find((f) => path.parse(f).name === 'cover');
  return {
    cover: coverFile ? mediaUrl(id, coverFile) : null,
    photos: [...toUrls('main'), ...toUrls('common')]
  };
}

type RawCase = { id: string; slug: string; data: CaseData };

let casesCache: RawCase[] | null = null;

function loadRawCases(): RawCase[] {
  if (casesCache) return casesCache;

  const files = fs.existsSync(CONTENT_DIR) ? fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.json')) : [];

  const cases: RawCase[] = files.map((file) => {
    const id = file.replace(/\.json$/, '');
    let parsed: unknown;
    try {
      parsed = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf-8'));
    } catch (e) {
      throw new Error(`content/cases/${file}: невалидный JSON — ${(e as Error).message}`);
    }
    const result = caseSchema.safeParse(parsed);
    if (!result.success) {
      const issues = result.error.issues.map((i) => `поле "${i.path.join('.')}" — ${i.message}`).join('; ');
      throw new Error(`content/cases/${file}: невалидная схема — ${issues}`);
    }
    return { id, slug: caseSlug(id, result.data), data: result.data };
  });

  const owners = new Map<string, string>();
  for (const c of cases) {
    const owner = owners.get(c.slug);
    if (owner) {
      throw new Error(
        `content/cases/${owner}.json и content/cases/${c.id}.json дают одинаковый адрес "${c.slug}": у кейсов должны различаться название или год`
      );
    }
    owners.set(c.slug, c.id);
  }

  casesCache = cases;
  return casesCache;
}

function visible(): RawCase[] {
  return loadRawCases().filter((c) => SHOW_DRAFTS || !c.data.draft);
}

function toCardData(c: RawCase, locale: Locale): CaseCardData {
  const { cover, photos } = scanPhotos(c.id);
  return {
    slug: c.slug,
    draft: c.data.draft,
    title: caseTitle(c.data),
    subtitle: c.data.subtitle ? pickLocalized(locale, c.data.subtitle) : undefined,
    priceEur: c.data.priceEur,
    verdict: c.data.verdict,
    cover: cover ?? photos[0] ?? null,
    photoCount: photos.length
  };
}

export function getAllCases(locale: Locale): CaseCardData[] {
  // 1) с полем order, по возрастанию; 2) без order: по дате осмотра, новые первыми.
  // Остальное (равный order, нет дат) остаётся в порядке имён файлов: сортировка стабильная
  return visible()
    .sort((a, b) => {
      const ao = a.data.order;
      const bo = b.data.order;
      if (ao !== undefined && bo !== undefined) return ao - bo;
      if (ao !== undefined) return -1;
      if (bo !== undefined) return 1;
      return (b.data.inspectedAt ?? '').localeCompare(a.data.inspectedAt ?? '');
    })
    .map((c) => toCardData(c, locale));
}

export function getAllCaseSlugs(): string[] {
  return visible().map((c) => c.slug);
}

export function hasPublishedCases(): boolean {
  return loadRawCases().some((c) => !c.data.draft);
}

export function getCase(slug: string, locale: Locale): CaseDetailData | null {
  const found = visible().find((c) => c.slug === slug);
  if (!found) return null;
  const { data } = found;
  const { photos } = scanPhotos(found.id);

  return {
    ...toCardData(found, locale),
    inspectedAt: data.inspectedAt,
    verdictText: data.verdictText ? pickLocalized(locale, data.verdictText) : undefined,
    result: data.result ? pickLocalized(locale, data.result) : undefined,
    negotiation: data.negotiation ? pickLocalized(locale, data.negotiation) : undefined,
    specs: data.specs.map((s) => ({ label: pickLocalized(locale, s.label), value: pickLocalized(locale, s.value) })),
    galleryPhotos: photos
  };
}
