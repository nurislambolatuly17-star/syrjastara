import { useId } from 'react';
import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { withTokenColor } from '@/components/ui/withTokenColor';

interface FadeProps {
  direction?: 'down' | 'left';
  /** Цвет перехода — классом text-*. */
  className?: string;
  color?: string;
}

/** Мягкий переход «прозрачный → цвет токена», заполняет родителя. */
function BaseFade({ direction = 'down', className, color = 'currentColor' }: FadeProps) {
  const id = `fade-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const axis =
    direction === 'down'
      ? { x1: '0', y1: '0', x2: '0', y2: '1' }
      : { x1: '1', y1: '0', x2: '0', y2: '0' };
  return (
    <View pointerEvents="none" className={`absolute inset-0 ${className ?? ''}`}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={id} {...axis}>
            <Stop offset="0" stopColor={color} stopOpacity={0} />
            <Stop offset="1" stopColor={color} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

export const Fade = withTokenColor(BaseFade);
