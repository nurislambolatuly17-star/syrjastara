import { Pressable, Text } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'secondary' | 'outline';
  icon?: IconName;
  className?: string;
}

export function Button({
  label,
  onPress,
  variant = 'secondary',
  icon,
  className = '',
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className={`h-[52px] flex-row items-center justify-center gap-2 rounded-md px-3 active:bg-surface-3 ${
        variant === 'outline' ? 'border border-border' : 'bg-surface-2'
      } ${className}`}
    >
      {icon && <Icon name={icon} size={20} strokeWidth={2} className="text-ink" />}
      <Text numberOfLines={1} className="shrink font-bold text-row text-ink">
        {label}
      </Text>
    </Pressable>
  );
}
