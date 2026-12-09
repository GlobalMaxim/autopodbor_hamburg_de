import { z } from 'zod';
import { localizedStringSchema, reportSpecSchema } from '@/lib/reports/schema';

// все поля, кроме title, необязательны: страница показывает только заполненное
export const caseSchema = z.object({
  draft: z.boolean().default(false),
  // дата осмотра, YYYY-MM-DD; по ней сортируется список (новые первыми)
  inspectedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'inspectedAt должен быть в формате YYYY-MM-DD').optional(),
  title: z.string(),
  // порядок в списках (главная и /cases): кейсы с order идут первыми по возрастанию (1, 2, 3…),
  // остальные дальше, по дате осмотра. На странице не показывается
  order: z.number().int().optional(),
  // год: попадает в заголовок и в адрес страницы ("/cases/bmw-x1-xdrive-25d-xline-2020")
  year: z.coerce.string().regex(/^\d{4}$/, 'year должен быть четырёхзначным годом').optional(),
  subtitle: localizedStringSchema.optional(),
  // цена в объявлении
  priceEur: z.number().int().positive().optional(),
  // метка: рекомендуем / не рекомендуем
  verdict: z.enum(['good', 'bad']).optional(),
  // "Итог" — короткий вывод специалиста, показывается в карточке вердикта
  verdictText: localizedStringSchema.optional(),
  // "Результат проверки"
  result: localizedStringSchema.optional(),
  // "Торг"
  negotiation: localizedStringSchema.optional(),
  specs: z.array(reportSpecSchema).default([])
});

export type CaseData = z.infer<typeof caseSchema>;
