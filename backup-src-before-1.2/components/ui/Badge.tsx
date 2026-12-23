import { Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';
import { CATEGORY, type Category } from '@/constants/theme';
import { useT } from '@/i18n';

const CATEGORY_ICON: Record<Category, IconName> = {
  event: 'calendar',
  job: 'briefcase',
  program: 'graduation',
  grant: 'award',
  news: 'news',
};

export function Badge({ category }: { category: Category }) {
  const t = useT();
  const style = CATEGORY[category];
  return (
    <View
      className={`h-7 flex-row items-center gap-[6px] self-start rounded-sm px-[10px] ${style.tint}`}
    >
      <Icon name={CATEGORY_ICON[category]} size={15} strokeWidth={2} className={style.ink} />
      <Text className={`font-semibold text-caption ${style.ink}`}>{t.category[category]}</Text>
    </View>
  );
}
