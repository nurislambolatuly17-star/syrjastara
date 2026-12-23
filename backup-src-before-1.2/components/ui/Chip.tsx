import { Pressable, Text, View } from 'react-native';

interface ChipProps {
  label: string;
  active?: boolean;
  count?: number;
  onPress?: () => void;
}

export function Chip({ label, active = false, count, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      className={`h-[38px] flex-row items-center gap-[6px] rounded-pill px-4 ${
        active ? 'bg-brand' : 'bg-surface-2 active:bg-surface-3'
      }`}
    >
      <Text className={`font-semibold text-body ${active ? 'text-on-brand' : 'text-ink'}`}>
        {label}
      </Text>
      {count !== undefined && count > 0 && (
        <View
          className={`h-5 min-w-[20px] items-center justify-center rounded-pill px-[6px] ${
            active ? 'bg-on-brand' : 'bg-surface'
          }`}
        >
          <Text className={`font-bold text-label ${active ? 'text-brand' : 'text-ink'}`}>
            {count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
