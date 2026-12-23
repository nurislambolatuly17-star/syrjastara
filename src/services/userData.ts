import AsyncStorage from '@react-native-async-storage/async-storage';

import type { UserData } from '@/types/user';

export const EMPTY_USER_DATA: UserData = {
  favorites: [],
  applications: [],
  checkIns: [],
  reviews: [],
  readNotifications: [],
  topics: ['it', 'center', 'business', 'volunteer'],
};

const storageKey = (accountId: string) => `user-data.${accountId}`;

/** Повреждённые или старые данные не ломают запуск: берём только верные поля. */
export async function loadUserData(accountId: string): Promise<UserData> {
  try {
    const raw = await AsyncStorage.getItem(storageKey(accountId));
    const parsed: unknown = raw === null ? null : JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY_USER_DATA;
    const valid = Object.entries(parsed).filter(
      ([key, value]) => key in EMPTY_USER_DATA && Array.isArray(value),
    );
    return { ...EMPTY_USER_DATA, ...(Object.fromEntries(valid) as Partial<UserData>) };
  } catch (error) {
    console.warn('Не удалось прочитать данные пользователя', error);
    return EMPTY_USER_DATA;
  }
}

export async function saveUserData(accountId: string, data: UserData): Promise<void> {
  await AsyncStorage.setItem(storageKey(accountId), JSON.stringify(data));
}

export async function clearUserData(accountId: string): Promise<void> {
  await AsyncStorage.removeItem(storageKey(accountId));
}
