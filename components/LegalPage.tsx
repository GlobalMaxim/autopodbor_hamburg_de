import { Fragment } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getLegal } from '@/content/legal';
import type { LegalBlock } from '@/content/legal/types';
import { Link } from '@/i18n/navigation';

const linkClass =
  'rounded-sm text-paper underline decoration-accent underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

// URL, e-mail и телефон внутри обычного текста становятся ссылками
const LINKABLE = /(https:\/\/[^\s)]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\+\d[\d ]{8,}\d)/g;

function linkify(text: string) {
  return text.split(LINKABLE).map((part, i) => {
    // split с захватывающей группой: совпадения всегда на нечётных местах
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const href = part.startsWith('https://')
      ? part
      : part.includes('@')
        ? `mailto:${part}`
        : `tel:${part.replaceAll(' ', '')}`;
    const external = href.startsWith('https://');
    return (
      <a
        key={i}
        href={href}
        className={`${linkClass} break-all`}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {part}
      </a>
    );
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p>{linkify(block)}</p>;

  if ('list' in block) {
    return (
      <ul className="list-disc space-y-1 pl-5 marker:text-accent">
        {block.list.map((item) => (
          <li key={item}>{linkify(item)}</li>
        ))}
      </ul>
    );
  }

  return (
    <address className="not-italic text-paper">
      {block.lines.map((line) => (
        <span key={line} className="block">
          {linkify(line)}
        </span>
      ))}
    </address>
  );
}

export default function LegalPage({ locale, doc }: { locale: string; doc: 'impressum' | 'datenschutz' }) {
  const { translationNote, ...content } = getLegal(locale);
  const { title, sections, updated } = content[doc];
  // в Impressum разделы не нумеруем — это короткая карточка реквизитов
  const numbered = doc === 'datenschutz';

  return (
    // hyphens + break-words: длинные немецкие слова не должны распирать экран телефона
    <article className="mx-auto max-w-3xl hyphens-auto break-words px-5 py-16">
      <Breadcrumbs items={[{ label: doc === 'impressum' ? 'Impressum' : 'Datenschutz' }]} />
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>

      {translationNote && (
        <p className="mt-6 rounded-xl border border-line bg-surface-2 p-4 text-sm leading-relaxed text-muted">
          {translationNote.text}{' '}
          <Link href={`/${doc}`} locale="de" hrefLang="de" className={linkClass}>
            {translationNote.link}
          </Link>
        </p>
      )}

      {sections.map((section, i) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            {numbered && `${i + 1}. `}
            {section.title}
          </h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted">
            {section.blocks.map((block, j) => (
              <Block key={j} block={block} />
            ))}
          </div>
        </section>
      ))}

      {updated && <p className="mt-12 border-t border-line pt-4 text-sm text-muted">{updated}</p>}
    </article>
  );
}
