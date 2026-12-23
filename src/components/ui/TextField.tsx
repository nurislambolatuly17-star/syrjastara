import { useState } from 'react';
import { Pressable, Text, View, type TextInputProps } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { Input } from '@/components/ui/Input';
import { useT } from '@/i18n';

interface TextFieldProps
  extends Pick<
    TextInputProps,
    | 'autoCapitalize'
    | 'autoComplete'
    | 'autoFocus'
    | 'keyboardType'
    | 'onSubmitEditing'
    | 'placeholder'
    | 'returnKeyType'
  > {
  label: string;
  icon: IconName;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  valid?: boolean;
  secure?: boolean;
}

export function TextField({
  label,
  icon,
  value,
  onChange,
  onBlur,
  error,
  valid = false,
  secure = false,
  ...input
}: TextFieldProps) {
  const t = useT();
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const border = error
    ? 'border-danger'
    : focused || valid
      ? 'border-brand'
      : 'border-surface-2';

  return (
    <View className="gap-[6px]">
      <Text className="font-semibold text-caption text-muted">{label}</Text>
      <View
        className={`h-[52px] flex-row items-center gap-[10px] rounded-md border-[1.5px] pl-[14px] ${border} ${
          focused ? 'bg-surface' : 'bg-surface-2'
        }`}
      >
        <Icon name={icon} size={20} className="text-muted" />
        <Input
          {...input}
          value={value}
          onChangeText={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          secureTextEntry={secure && !visible}
          accessibilityLabel={label}
          className="h-full flex-1 p-0 font-sans text-[15px] text-ink"
        />
        {secure ? (
          <Pressable
            onPress={() => setVisible(!visible)}
            accessibilityRole="button"
            accessibilityLabel={visible ? t.auth.hidePassword : t.auth.showPassword}
            className="h-full w-12 items-center justify-center"
          >
            <Icon name={visible ? 'eye-off' : 'eye'} size={20} className="text-muted" />
          </Pressable>
        ) : (
          <View className="w-12 items-center">
            {valid && !error && <Icon name="circle-check" size={20} className="text-brand" />}
          </View>
        )}
      </View>
      {error && (
        <View className="flex-row items-center gap-[6px]">
          <Icon name="alert" size={15} className="text-danger-ink" />
          <Text className="flex-1 font-medium text-caption text-danger-ink">{error}</Text>
        </View>
      )}
    </View>
  );
}
