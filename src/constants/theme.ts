/**
 * Соответствие «категория → классы». Сами цвета живут в src/styles/tokens.css,
 * здесь только имена Tailwind-классов.
 */
export type Category = 'event' | 'job' | 'program' | 'grant' | 'news';

interface CategoryStyle {
  /** Полоса карточки. */
  strip: string;
  /** Фон плашки. */
  tint: string;
  /** Текст и иконки на плашке, ссылка «Подробнее». */
  ink: string;
}

export const CATEGORY: Record<Category, CategoryStyle> = {
  event: { strip: 'bg-event', tint: 'bg-event-tint', ink: 'text-event-ink' },
  job: { strip: 'bg-job', tint: 'bg-job-tint', ink: 'text-job-ink' },
  program: {
    strip: 'bg-brand-vivid',
    tint: 'bg-brand-tint',
    ink: 'text-brand-ink',
  },
  grant: { strip: 'bg-grant', tint: 'bg-grant-tint', ink: 'text-grant-ink' },
  news: { strip: 'bg-news', tint: 'bg-news-tint', ink: 'text-news-ink' },
};
