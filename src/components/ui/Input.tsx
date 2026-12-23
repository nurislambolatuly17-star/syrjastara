import { Platform, TextInput, type TextInputProps } from 'react-native';
import { cssInterop } from 'nativewind';

interface InputProps extends TextInputProps {
  /** Приходит из класса text-muted, см. ниже. */
  hintColor?: string;
}

function BaseInput({ hintColor, ...props }: InputProps) {
  return (
    <TextInput
      autoCorrect={false}
      underlineColorAndroid="transparent"
      {...props}
      {...(hintColor !== undefined && { placeholderTextColor: hintColor })}
    />
  );
}

// Цвет подсказки передаём полю напрямую: иначе Android берёт свой, почти невидимый.
if (Platform.OS !== 'web') {
  cssInterop(BaseInput, {
    className: 'style',
    placeholderClassName: { target: false, nativeStyleToProp: { color: 'hintColor' } },
  });
}

/** Поле ввода: подсказка всегда цвета muted. */
export function Input({ className = '', ...props }: TextInputProps) {
  return (
    <BaseInput
      {...props}
      className={`${className} ${Platform.OS === 'web' ? 'placeholder:text-muted' : ''}`}
      placeholderClassName="text-muted"
    />
  );
}
