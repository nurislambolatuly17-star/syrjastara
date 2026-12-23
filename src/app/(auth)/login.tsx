import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { BuildLabel } from '@/components/ui/BuildLabel';
import { Button } from '@/components/ui/Button';
import { useOverlay } from '@/components/ui/Overlay';
import { Segmented } from '@/components/ui/Segmented';
import { useAuth } from '@/hooks/useAuth';
import { useT } from '@/i18n';

type AuthMode = 'login' | 'register';

export default function LoginScreen() {
  const t = useT();
  const { loginDemo } = useAuth();
  const { toast } = useOverlay();
  const [mode, setMode] = useState<AuthMode>('login');
  const [demoLoading, setDemoLoading] = useState(false);
  const isLogin = mode === 'login';

  const enterDemo = async () => {
    setDemoLoading(true);
    const code = await loginDemo();
    if (code !== null) {
      toast(t.auth.errors[code], 'error');
      setDemoLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface">
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="gap-5 px-4 pb-6 pt-4"
        >
          <View>
            {isLogin && (
              <View className="mb-3 h-[70px] w-[70px] overflow-hidden rounded-pill border-[3px] border-silver">
                <Image
                  source={require('@/assets/images/jo-mark-badge.png')}
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                />
              </View>
            )}
            <Text accessibilityRole="header" className="font-bold text-title-1 text-ink">
              {isLogin ? t.auth.loginTitle : t.auth.registerTitle}
            </Text>
            <Text className="mt-1 font-sans text-body text-muted">
              {isLogin ? t.auth.loginSubtitle : t.auth.registerSubtitle}
            </Text>
          </View>

          <Segmented
            options={[
              { value: 'login', label: t.auth.login },
              { value: 'register', label: t.auth.register },
            ]}
            value={mode}
            onChange={setMode}
            tone="plain"
          />

          {isLogin ? <LoginForm /> : <RegisterForm />}

          <View className="flex-row items-center gap-3">
            <View className="h-px flex-1 bg-border" />
            <Text className="font-medium text-caption text-muted">{t.auth.or}</Text>
            <View className="h-px flex-1 bg-border" />
          </View>
          <Button
            variant="outline"
            icon="rocket"
            label={t.auth.demo}
            loading={demoLoading}
            onPress={enterDemo}
          />
          {isLogin && (
            <Text className="text-center font-medium text-callout text-muted">
              {t.auth.noAccount}
              <Text
                onPress={() => setMode('register')}
                accessibilityRole="button"
                className="font-semibold text-brand"
              >
                {t.auth.toRegister}
              </Text>
            </Text>
          )}
          <BuildLabel />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
