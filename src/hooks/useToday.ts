import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { toDayKey } from '@/services/dates';

/** Сегодняшний день. Обновляется, когда приложение снова открыли. */
export function useToday(): string {
  const [today, setToday] = useState(() => toDayKey(new Date()));
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setToday(toDayKey(new Date()));
    });
    return () => subscription.remove();
  }, []);
  return today;
}
