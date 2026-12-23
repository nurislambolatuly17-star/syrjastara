import { Alert } from 'react-native';

/** Раздел свёрстан не полностью: честно говорим об этом вместо «мёртвой» кнопки. */
export function comingSoon(title: string) {
  Alert.alert(title, 'Этот раздел ещё в разработке.');
}
