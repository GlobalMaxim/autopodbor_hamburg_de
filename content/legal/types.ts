// Тексты Impressum и Datenschutz. Юридически действует немецкая версия (de.ts),
// ru.ts и uk.ts — переводы: любое изменение сначала вносится в de.ts.
export type LegalBlock = string | { list: string[] } | { lines: string[] };

export type LegalSection = { title: string; blocks: LegalBlock[] };

export type LegalDoc = {
  title: string;
  sections: LegalSection[];
  updated?: string;
};

export type LegalContent = {
  // пометка «перевод» со ссылкой на немецкую версию; у самой немецкой версии её нет
  translationNote?: { text: string; link: string };
  impressum: LegalDoc;
  datenschutz: LegalDoc;
};
