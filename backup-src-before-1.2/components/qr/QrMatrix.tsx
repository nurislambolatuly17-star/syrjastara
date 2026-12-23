import { Platform, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { withTokenColor } from '@/components/ui/withTokenColor';

interface QrMatrixProps {
  matrix: string[];
  size: number;
  className?: string;
  color?: string;
}

function BaseQrMatrix({ matrix, size, className, color = 'currentColor' }: QrMatrixProps) {
  const path = matrix
    .flatMap((row, y) => [...row].map((cell, x) => (cell === '1' ? `M${x} ${y}h1v1h-1z` : '')))
    .join('');
  const code = (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${matrix.length} ${matrix.length}`}
    >
      <Path d={path} fill={color} />
    </Svg>
  );
  return Platform.OS === 'web' ? <View className={className}>{code}</View> : code;
}

export const QrMatrix = withTokenColor(BaseQrMatrix);
