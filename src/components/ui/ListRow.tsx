import { Children, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';

/** Подпись группы над списком. */
export function GroupLabel({ children }: { children: string }) {
  return <Text className="px-1 pb-2 font-semibold text-caption text-muted">{children}</Text>;
}

/** Сгруппированный список: разделитель начинается от текста строки. */
export function ListGroup({ children }: { children: ReactNode }) {
  return (
    <View className="overflow-hidden rounded-lg border border-border bg-surface">
      {Children.toArray(children).map((child, index) => (
        <View key={index}>
          {index > 0 && <View className="ml-[52px] h-px bg-border" />}
          {child}
        </View>
      ))}
    </View>
  );
}

interface ListRowProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  value?: string;
  danger?: boolean;
  /** Замена шеврону справа (например, плашка «Отмечен»). */
  trailing?: ReactNode;
  onPress?: () => void;
}

export function ListRow({
  icon,
  title,
  subtitle,
  value,
  danger = false,
  trailing,
  onPress,
}: ListRowProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      className="min-h-[56px] flex-row items-center gap-3 px-[14px] py-3 active:bg-surface-2"
    >
      <Icon name={icon} size={24} className={danger ? 'text-danger-ink' : 'text-brand'} />
      <View className="flex-1 gap-[2px]">
        <Text className={`font-semibold text-row ${danger ? 'text-danger-ink' : 'text-ink'}`}>
          {title}
        </Text>
        {subtitle && <Text className="font-medium text-caption text-muted">{subtitle}</Text>}
      </View>
      {value !== undefined && <Text className="font-medium text-callout text-muted">{value}</Text>}
      {trailing ? (
        <View className="justify-center">{trailing}</View>
      ) : (
        onPress && !danger && <Icon name="chevron-right" size={18} className="text-subtle" />
      )}
    </Pressable>
  );
}
