import { useRef } from 'react';
import { ScrollView, View, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar } from '@/components/navigation/AppBar';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { QuestList } from '@/components/profile/QuestList';
import { StatsBlock } from '@/components/profile/StatsBlock';
import { Button } from '@/components/ui/Button';
import { GroupLabel, ListGroup, ListRow } from '@/components/ui/ListRow';
import { useAppTheme } from '@/hooks/useAppTheme';
import { comingSoon } from '@/services/comingSoon';
import {
  accountItems,
  profileStats,
  profileUser,
  quests,
  systemItems,
} from '@/services/mock/profile';
import type { SettingsItem } from '@/types/profile';

function SettingsRow({ item }: { item: SettingsItem }) {
  return (
    <ListRow
      icon={item.icon}
      title={item.label}
      value={item.value}
      danger={item.danger}
      onPress={() => comingSoon(item.label)}
    />
  );
}

export default function ProfileScreen() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const { mode, toggle } = useAppTheme();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <AppBar onPressTitle={() => scrollRef.current?.scrollTo({ y: 0, animated: true })} />
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg"
        contentContainerClassName="gap-6 px-4 pb-4 pt-[14px]"
      >
        <View className="gap-[14px] rounded-lg border border-border bg-surface p-4">
          <ProfileHeader user={profileUser} />
          <StatsBlock stats={profileStats} quests={quests} />
          <Button
            variant="outline"
            label="Редактировать профиль"
            onPress={() => comingSoon('Редактирование профиля')}
          />
        </View>

        <QuestList quests={quests} />

        <View>
          <GroupLabel>Аккаунт</GroupLabel>
          <ListGroup>
            {accountItems.map((item) => (
              <SettingsRow key={item.id} item={item} />
            ))}
          </ListGroup>
        </View>

        <View>
          <GroupLabel>Система</GroupLabel>
          <ListGroup>
            <ListRow
              icon="moon"
              title="Тема"
              value={mode === 'dark' ? 'Тёмная' : 'Светлая'}
              onPress={toggle}
            />
            {systemItems
              .filter((item) => !item.danger)
              .map((item) => (
                <SettingsRow key={item.id} item={item} />
              ))}
          </ListGroup>
        </View>

        <ListGroup>
          {systemItems
            .filter((item) => item.danger)
            .map((item) => (
              <SettingsRow key={item.id} item={item} />
            ))}
        </ListGroup>
      </ScrollView>
    </SafeAreaView>
  );
}
