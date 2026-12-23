import { Text } from 'react-native';

import { useT } from '@/i18n';

/** Номер сборки: по нему на телефоне видно, что загружена новая версия. */
export function BuildLabel() {
  const t = useT();
  return <Text className="text-center font-medium text-label text-muted">{t.common.build}</Text>;
}
