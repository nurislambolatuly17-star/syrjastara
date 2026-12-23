import { useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import { setBackgroundColorAsync } from 'expo-system-ui';

import { withTokenColor } from '@/components/ui/withTokenColor';

interface BackdropProps {
  className?: string;
  color?: string;
}

/** Красит окно под приложением: оно видно за системными полосами и клавиатурой. */
function BaseBackdrop({ color }: BackdropProps) {
  useEffect(() => {
    if (Platform.OS === 'web' || color === undefined) return;
    setBackgroundColorAsync(color).catch(() => undefined);
  }, [color]);
  return null;
}

const Backdrop = withTokenColor(BaseBackdrop);

/**
 * Верхняя и нижняя системные полосы. onDark — под ними тёмный фон, значит, значки
 * светлые. Без NavigationBar Android подкладывает под кнопки белую полосу.
 */
export function SystemBars({ onDark }: { onDark: boolean }) {
  const style = onDark ? 'light' : 'dark';
  return (
    <>
      <StatusBar style={style} />
      {Platform.OS === 'android' && <NavigationBar style={style} />}
      <Backdrop className="text-surface" />
    </>
  );
}
