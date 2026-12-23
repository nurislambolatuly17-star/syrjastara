import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { Input } from '@/components/ui/Input';
import { useT } from '@/i18n';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export function SearchField({ value, onChange, placeholder }: SearchFieldProps) {
  const t = useT();
  return (
    <View className="h-12 flex-row items-center gap-[10px] rounded-md bg-surface-2 pl-[14px]">
      <Icon name="search" size={20} className="text-muted" />
      <Input
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        returnKeyType="search"
        className="h-full flex-1 p-0 font-sans text-[15px] text-ink"
      />
      {value !== '' ? (
        <Pressable
          onPress={() => onChange('')}
          accessibilityRole="button"
          accessibilityLabel={t.common.clear}
          className="h-12 w-11 items-center justify-center"
        >
          <Icon name="x" size={18} className="text-muted" />
        </Pressable>
      ) : (
        <View className="w-1" />
      )}
    </View>
  );
}
