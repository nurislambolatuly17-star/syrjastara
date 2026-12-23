import { useRef } from 'react';
import { ScrollView, View, type ScrollViewInstance } from 'react-native';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar } from '@/components/navigation/AppBar';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { StatsBlock } from '@/components/profile/StatsBlock';
import { ConfirmSheet } from '@/components/sheets/ConfirmSheet';
import { InfoSheet } from '@/components/sheets/InfoSheet';
import { BuildLabel } from '@/components/ui/BuildLabel';
import { GroupLabel, ListGroup, ListRow } from '@/components/ui/ListRow';
import { useOverlay } from '@/components/ui/Overlay';
import { useAppData } from '@/hooks/useAppData';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useAccount, useAuth } from '@/hooks/useAuth';
import { useT } from '@/i18n';

export default function ProfileScreen() {
  const t = useT();
  const router = useRouter();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const { mode, toggle } = useAppTheme();
  const { logout } = useAuth();
  const account = useAccount();
  const { data } = useAppData();
  const { openSheet } = useOverlay();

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
          <ProfileHeader account={account} />
          <StatsBlock />
        </View>

        <View>
          <GroupLabel>{t.profile.account}</GroupLabel>
          <ListGroup>
            <ListRow
              icon="send"
              title={t.applications.title}
              value={data.applications.length.toString()}
              onPress={() => router.push('/applications')}
            />
            <ListRow
              icon="id-card"
              title={t.profile.myQr}
              onPress={() => router.navigate({ pathname: '/qr', params: { mode: 'code' } })}
            />
            <ListRow
              icon="heart"
              title={t.favorites.title}
              value={data.favorites.length.toString()}
              onPress={() => router.push('/favorites')}
            />
          </ListGroup>
        </View>

        <View>
          <GroupLabel>{t.profile.system}</GroupLabel>
          <ListGroup>
            <ListRow
              icon="moon"
              title={t.profile.theme}
              value={mode === 'dark' ? t.profile.dark : t.profile.light}
              onPress={toggle}
            />
            <ListRow
              icon="info"
              title={t.profile.about}
              onPress={() =>
                openSheet(
                  <InfoSheet
                    icon="info"
                    title={t.appName}
                    paragraphs={[
                      ...t.auth.termsBody,
                      t.profile.version(Constants.expoConfig?.version ?? '1.0.0'),
                    ]}
                  />,
                )
              }
            />
          </ListGroup>
        </View>

        <ListGroup>
          <ListRow
            icon="log-out"
            title={t.auth.logout}
            danger
            onPress={() =>
              openSheet(
                <ConfirmSheet
                  icon="log-out"
                  title={t.auth.logoutTitle}
                  body={account.isDemo ? t.auth.logoutDemoBody : t.auth.logoutBody}
                  confirmLabel={t.auth.logout}
                  onConfirm={logout}
                />,
              )
            }
          />
        </ListGroup>
        <BuildLabel />
      </ScrollView>
    </SafeAreaView>
  );
}
