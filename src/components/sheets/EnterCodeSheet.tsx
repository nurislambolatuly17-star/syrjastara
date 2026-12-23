import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { TextField } from '@/components/ui/TextField';
import { useT } from '@/i18n';

interface EnterCodeSheetProps {
  /** Возвращает текст ошибки или null, если отметка засчитана. */
  onSubmit: (code: string) => string | null;
}

export function EnterCodeSheet({ onSubmit }: EnterCodeSheetProps) {
  const t = useT();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const submit = () => {
    if (code.trim() !== '') setError(onSubmit(code));
  };
  return (
    <View>
      <SheetHeader title={t.qr.enterTitle} body={t.qr.enterBody} />
      <TextField
        label={t.qr.enterCode}
        icon="keyboard"
        value={code}
        onChange={(value) => {
          setCode(value);
          setError(null);
        }}
        error={error ?? undefined}
        placeholder={t.qr.enterPlaceholder}
        autoCapitalize="characters"
        autoFocus
        returnKeyType="done"
        onSubmitEditing={submit}
      />
      <Button
        variant="primary"
        label={t.qr.enterSubmit}
        disabled={code.trim() === ''}
        className="mt-4"
        onPress={submit}
      />
    </View>
  );
}
