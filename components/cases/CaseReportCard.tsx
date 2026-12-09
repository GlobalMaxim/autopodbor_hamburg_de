type Section = { title: string; text?: string };

// "Результат проверки" и "Торг" в одной карточке; каждая строка текста — отдельный пункт с разделителем
export default function CaseReportCard({ sections }: { sections: Section[] }) {
  const filled = sections.filter((s) => s.text?.trim());
  if (!filled.length) return null;

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {filled.map((section) => {
        const lines = (section.text ?? '')
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

        return (
          <section key={section.title} className="p-5 md:p-7">
            <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-paper md:text-2xl">
              <span aria-hidden className="h-6 w-1 shrink-0 rounded-full bg-accent" />
              {section.title}
            </h2>
            <ul className="mt-4 divide-y divide-line">
              {lines.map((line, i) => (
                <li key={i} className="py-3.5 text-base leading-relaxed text-paper first:pt-0 last:pb-0 md:text-[17px]">
                  {line}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
