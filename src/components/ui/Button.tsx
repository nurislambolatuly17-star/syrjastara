import { ActivityIndicator, Pressable, Text } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'done' | 'danger';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

const BOX: Record<ButtonVariant, string> = {
  primary: 'bg-brand active:opacity-80',
  secondary: 'bg-surface-2 active:bg-surface-3',
  outline: 'border border-border active:bg-surface-3',
  done: 'bg-brand-tint active:opacity-80',
  danger: 'bg-danger active:opacity-80',
};

const INK: Record<ButtonVariant, string> = {
  primary: 'text-on-brand',
  secondary: 'text-ink',
  outline: 'text-ink',
  done: 'text-brand-ink',
  danger: 'text-on-danger',
};

export function Button({
  label,
  onPress,
  variant = 'secondary',
  size = 'md',
  icon,
  disabled = false,
  loading = false,
  className = '',
}: ButtonProps) {
  const ink = disabled ? 'text-muted' : INK[variant];
  const shape = size === 'sm' ? 'h-10 rounded-sm px-4' : 'h-[52px] rounded-md px-3';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      className={`flex-row items-center justify-center gap-2 ${shape} ${
        disabled ? 'bg-surface-3' : BOX[variant]
      } ${className}`}
    >
      {loading && <ActivityIndicator size="small" className={ink} />}
      {!loading && icon && <Icon name={icon} size={20} strokeWidth={2} className={ink} />}
      <Text
        numberOfLines={1}
        className={`shrink font-bold ${size === 'sm' ? 'text-body' : 'text-row'} ${ink}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
