import type { ComponentType } from 'react';
import { Platform } from 'react-native';
import { cssInterop } from 'nativewind';

/**
 * SVG не понимает className. На телефоне NativeWind достаёт цвет из класса text-*
 * и передаёт его в prop color; в браузере класс нужен самому компоненту.
 */
export function withTokenColor<P extends { className?: string; color?: string }>(
  Component: ComponentType<P>,
): ComponentType<P> {
  if (Platform.OS === 'web') return Component;
  cssInterop(Component as ComponentType<{ className?: string; color?: string }>, {
    className: { target: false, nativeStyleToProp: { color: true } },
  });
  return Component;
}
