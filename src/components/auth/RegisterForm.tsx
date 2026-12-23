import { useState } from 'react';
import { Text, View } from 'react-native';

import { Checkbox } from '@/components/auth/Checkbox';
import { InfoSheet } from '@/components/sheets/InfoSheet';
import { Button } from '@/components/ui/Button';
import { useOverlay } from '@/components/ui/Overlay';
import { TextField } from '@/components/ui/TextField';
import { useAuth } from '@/hooks/useAuth';
import { useT } from '@/i18n';
import { isEmail, isFullName, MIN_PASSWORD, passwordStrength } from '@/services/validation';

type Field = 'name' | 'email' | 'password';

function StrengthMeter({ value }: { value: string }) {
  const t = useT();
  const strength = passwordStrength(value);
  const color = strength <= 1 ? 'bg-danger' : strength < 4 ? 'bg-job' : 'bg-brand';
  if (strength === 0) return null;
  return (
    <View className="-mt-2 gap-[6px]">
      <View className="flex-row gap-1">
        {[1, 2, 3, 4].map((step) => (
          <View
            key={step}
            className={`h-1 flex-1 rounded-pill ${step <= strength ? color : 'bg-surface-3'}`}
          />
        ))}
      </View>
      <Text className="font-medium text-caption text-muted">{t.auth.strength[strength]}</Text>
    </View>
  );
}

export function RegisterForm() {
  const t = useT();
  const { register } = useAuth();
  const { openSheet } = useOverlay();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  // Ошибку показываем после ухода из поля, а не на каждой букве.
  const [left, setLeft] = useState({ name: false, email: false, password: false });
  const [agreed, setAgreed] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const valid = {
    name: isFullName(values.name),
    email: isEmail(values.email),
    password: values.password.length >= MIN_PASSWORD,
  };
  const messages = {
    name: t.auth.errors.name,
    email: t.auth.errors.email,
    password: t.auth.errors.passwordShort,
  };
  const canSubmit = valid.name && valid.email && valid.password && agreed;

  const bind = (field: Field) => ({
    value: values[field],
    valid: valid[field],
    error: left[field] && values[field] !== '' && !valid[field] ? messages[field] : undefined,
    onChange: (value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setServerError(null);
    },
    onBlur: () => setLeft((prev) => ({ ...prev, [field]: true })),
  });

  const submit = async () => {
    if (!canSubmit || loading) return;
    setLoading(true);
    const code = await register(values.name, values.email, values.password);
    if (code !== null) {
      setServerError(t.auth.errors[code]);
      setLoading(false);
    }
  };

  const email = bind('email');
  return (
    <View className="gap-4">
      <TextField
        {...bind('name')}
        label={t.auth.name}
        icon="user"
        placeholder={t.auth.namePlaceholder}
        autoCapitalize="words"
        autoComplete="name"
        returnKeyType="next"
      />
      <TextField
        {...email}
        error={serverError ?? email.error}
        label={t.auth.email}
        icon="mail"
        placeholder={t.auth.emailPlaceholder}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        returnKeyType="next"
      />
      <TextField
        {...bind('password')}
        label={t.auth.password}
        icon="lock"
        placeholder={t.auth.passwordPlaceholder}
        secure
        autoCapitalize="none"
        autoComplete="new-password"
        returnKeyType="done"
      />
      <StrengthMeter value={values.password} />
      <Checkbox
        checked={agreed}
        onChange={setAgreed}
        label={`${t.auth.agreeStart}${t.auth.agreeLink}${t.auth.agreeEnd}`}
      >
        <Text className="font-medium text-callout text-muted">
          <Text onPress={() => setAgreed(!agreed)}>{t.auth.agreeStart}</Text>
          <Text
            onPress={() =>
              openSheet(
                <InfoSheet
                  icon="info"
                  title={t.auth.termsTitle}
                  paragraphs={t.auth.termsBody}
                />,
              )
            }
            accessibilityRole="link"
            className="font-semibold text-brand"
          >
            {t.auth.agreeLink}
          </Text>
          <Text onPress={() => setAgreed(!agreed)}>{t.auth.agreeEnd}</Text>
        </Text>
      </Checkbox>
      <Button
        variant="primary"
        label={t.auth.submitRegister}
        disabled={!canSubmit}
        loading={loading}
        onPress={submit}
      />
    </View>
  );
}
