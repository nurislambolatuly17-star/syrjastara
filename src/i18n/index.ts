import { ru } from '@/i18n/ru';

export type Strings = typeof ru;

/** Тексты интерфейса. Казахский и переключатель появятся на этапе 2. */
export function useT(): Strings {
  return ru;
}
