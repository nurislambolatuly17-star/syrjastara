import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Appearance, Platform, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'dark' | 'light';

interface ThemeValue {
  mode: ThemeMode;
  /** false, пока сохранённая тема читается из памяти телефона. */
  ready: boolean;
  toggle: () => void;
}

const STORAGE_KEY = 'theme-mode';
const ThemeContext = createContext<ThemeValue | null>(null);

/** Состояние темы: по умолчанию тёмная, выбор сохраняется между запусками. */
export function useStoredTheme(): ThemeValue {
  const [mode, setMode] = useState<ThemeMode>('dark');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .catch(() => null) // Хранилище недоступно — остаёмся на тёмной теме.
      .then((saved) => {
        if (saved === 'light') setMode('light');
        setReady(true);
      });
  }, []);

  // Клавиатура и системные окна должны быть в той же теме, что и приложение.
  useEffect(() => {
    if (ready && Platform.OS !== 'web') Appearance.setColorScheme(mode);
  }, [mode, ready]);

  const toggle = useCallback(() => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch((error: unknown) => {
      console.warn('Не удалось сохранить тему', error);
    });
  }, [mode]);

  return useMemo(() => ({ mode, ready, toggle }), [mode, ready, toggle]);
}

/** Раздаёт цвета из src/styles/tokens.css всему приложению. */
export function ThemeProvider({ value, children }: { value: ThemeValue; children: ReactNode }) {
  return (
    <ThemeContext value={value}>
      <View className={`flex-1 bg-bg ${value.mode === 'dark' ? 'theme-dark' : 'theme-light'}`}>
        {children}
      </View>
    </ThemeContext>
  );
}

export function useAppTheme(): ThemeValue {
  const value = use(ThemeContext);
  if (!value) throw new Error('useAppTheme: нет ThemeProvider');
  return value;
}
