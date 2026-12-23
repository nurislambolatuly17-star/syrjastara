import { Pressable, Text, View } from 'react-native';

interface SegmentedProps<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** brand — на фоне экрана, plain — на поверхности (экран QR). */
  tone?: 'brand' | 'plain';
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  tone = 'brand',
}: SegmentedProps<T>) {
  const isBrand = tone === 'brand';
  return (
    <View
      className={`flex-row rounded-pill border p-1 ${
        isBrand ? 'border-border bg-surface' : 'border-surface-2 bg-surface-2'
      }`}
    >
      {options.map((option) => {
        const active = option.value === value;
        const activeBg = isBrand ? 'bg-brand' : 'bg-surface';
        const activeText = isBrand ? 'text-on-brand' : 'text-ink';
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            className={`h-10 flex-1 items-center justify-center rounded-pill ${active ? activeBg : ''}`}
          >
            <Text className={`font-semibold text-body ${active ? activeText : 'text-muted'}`}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
