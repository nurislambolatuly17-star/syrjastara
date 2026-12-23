import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  children: ReactNode;
}

export function Checkbox({ checked, onChange, label, children }: CheckboxProps) {
  return (
    <View className="flex-row items-center gap-3">
      <Pressable
        onPress={() => onChange(!checked)}
        hitSlop={12}
        accessibilityRole="checkbox"
        accessibilityLabel={label}
        accessibilityState={{ checked }}
        className={`h-[22px] w-[22px] items-center justify-center rounded-[6px] ${
          checked ? 'bg-brand' : 'border-[1.5px] border-subtle'
        }`}
      >
        {checked && <Icon name="check" size={16} strokeWidth={2.5} className="text-on-brand" />}
      </Pressable>
      <View className="flex-1">{children}</View>
    </View>
  );
}
