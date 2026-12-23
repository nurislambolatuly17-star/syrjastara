import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';

/** Экран сейчас впереди. Открытые под ним экраны не размонтируются. */
export function useScreenFocused(): boolean {
  const [focused, setFocused] = useState(false);
  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );
  return focused;
}
