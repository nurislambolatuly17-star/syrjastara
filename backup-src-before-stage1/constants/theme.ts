/**
 * Соответствие «категория → классы». Сами цвета живут в src/styles/tokens.css,
 * здесь только имена Tailwind-классов.
 */
export type Category = 'event' | 'job' | 'program' | 'grant' | 'news';

interface CategoryStyle {
  label: string;
  /** Полоса карточки. */
  strip: string;
  /** Фон плашки. */
  tint: string;
  /** Текст и иконки на плашке, ссылка «Подробнее». */
  ink: string;
}

export const CATEGORY: Record<Category, CategoryStyle> = {
  event: { label: 'Мероприятие', strip: 'bg-event', tint: 'bg-event-tint', ink: 'text-event-ink' },
  job: { label: 'Вакансия', strip: 'bg-job', tint: 'bg-job-tint', ink: 'text-job-ink' },
  program: {
    label: 'Программа',
    strip: 'bg-brand-vivid',
    tint: 'bg-brand-tint',
    ink: 'text-brand-ink',
  },
  grant: { label: 'Грант', strip: 'bg-grant', tint: 'bg-grant-tint', ink: 'text-grant-ink' },
  news: { label: 'Новость', strip: 'bg-news', tint: 'bg-news-tint', ink: 'text-news-ink' },
};
