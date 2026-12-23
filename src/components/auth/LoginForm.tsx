import { useState } from 'react';
import { Text, View } from 'react-native';

import { Checkbox } from '@/components/auth/Checkbox';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { useAuth } from '@/hooks/useAuth';
import { useT } from '@/i18n';
import { isEmail } from '@/services/validation';

export function LoginForm() {
  const t = useT();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [emailLeft, setEmailLeft] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const canSubmit = isEmail(email) && password !== '';

  const submit = async () => {
    if (!canSubmit || loading) return;
    setLoading(true);
    const code = await login(email, password, remember);
    if (code !== null) {
      setError(t.auth.errors[code]);
      setLoading(false);
    }
  };

  return (
    <View className="gap-4">
      <TextField
        label={t.auth.email}
        icon="mail"
        value={email}
        onChange={(value) => {
          setEmail(value);
          setError(null);
        }}
        onBlur={() => setEmailLeft(true)}
        error={emailLeft && email !== '' && !isEmail(email) ? t.auth.errors.email : undefined}
        placeholder={t.auth.emailPlaceholder}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        returnKeyType="next"
      />
      <TextField
        label={t.auth.password}
        icon="lock"
        value={password}
        onChange={(value) => {
          setPassword(value);
          setError(null);
        }}
        error={error ?? undefined}
        secure
        autoCapitalize="none"
        autoComplete="current-password"
        returnKeyType="done"
        onSubmitEditing={submit}
      />
      <Checkbox checked={remember} onChange={setRemember} label={t.auth.remember}>
        <Text
          onPress={() => setRemember(!remember)}
          className="font-medium text-callout text-ink"
        >
          {t.auth.remember}
        </Text>
      </Checkbox>
      <Button
        variant="primary"
        label={t.auth.submitLogin}
        disabled={!canSubmit}
        loading={loading}
        onPress={submit}
      />
    </View>
  );
}
