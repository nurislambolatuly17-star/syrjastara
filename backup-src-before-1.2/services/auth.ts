import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRandomBytes, randomUUID } from 'expo-crypto';

import { hashPassword, verifyPassword, type PasswordRecord } from '@/services/password';
import { secureStorage } from '@/services/secureStorage';
import { clearUserData } from '@/services/userData';
import type { Account } from '@/types/user';

/** Код ошибки. Текст для пользователя — в i18n (auth.errors). */
export type AuthError = 'taken' | 'invalid' | 'storage';
export type AuthResult = { ok: true; account: Account } | { ok: false; error: AuthError };

const ACCOUNTS_KEY = 'auth-accounts';
const SESSION_KEY = 'auth.session';
const passwordKey = (id: string) => `auth.password.${id}`;

const DEMO_ACCOUNT: Account = {
  id: 'demo',
  participantId: 'JO-2026-48315',
  name: 'Аян Нұрлан',
  email: '',
  createdAt: '',
  basePoints: 120,
  isDemo: true,
};

async function readAccounts(): Promise<Account[]> {
  const raw = await AsyncStorage.getItem(ACCOUNTS_KEY);
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as Account[]) : [];
}

function newParticipantId(accounts: Account[]): string {
  const taken = new Set([DEMO_ACCOUNT, ...accounts].map((account) => account.participantId));
  for (;;) {
    const [a, b, c] = getRandomBytes(3);
    const number = 10_000 + (((a << 16) | (b << 8) | c) % 90_000);
    const id = `JO-${new Date().getFullYear()}-${number}`;
    if (!taken.has(id)) return id;
  }
}

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

/** Любой сбой хранилища превращаем в понятную ошибку, а не в вылет. */
async function guarded(action: () => Promise<AuthResult>): Promise<AuthResult> {
  try {
    return await action();
  } catch (error) {
    console.warn('Ошибка хранилища при входе', error);
    return { ok: false, error: 'storage' };
  }
}

export function register(name: string, email: string, password: string): Promise<AuthResult> {
  return guarded(async () => {
    const accounts = await readAccounts();
    const normalized = normalizeEmail(email);
    if (accounts.some((account) => account.email === normalized)) {
      return { ok: false, error: 'taken' };
    }
    const account: Account = {
      id: randomUUID(),
      participantId: newParticipantId(accounts),
      name: name.trim().replace(/\s+/g, ' '),
      email: normalized,
      createdAt: new Date().toISOString(),
      basePoints: 0,
      isDemo: false,
    };
    await secureStorage.set(passwordKey(account.id), JSON.stringify(await hashPassword(password)));
    await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
    await secureStorage.set(SESSION_KEY, account.id);
    return { ok: true, account };
  });
}

export function login(email: string, password: string, remember: boolean): Promise<AuthResult> {
  return guarded(async () => {
    const accounts = await readAccounts();
    const account = accounts.find((item) => item.email === normalizeEmail(email));
    const raw = account ? await secureStorage.get(passwordKey(account.id)) : null;
    // Не уточняем, что именно неверно: почта или пароль.
    if (!account || raw === null) return { ok: false, error: 'invalid' };
    if (!(await verifyPassword(password, JSON.parse(raw) as PasswordRecord))) {
      return { ok: false, error: 'invalid' };
    }
    if (remember) await secureStorage.set(SESSION_KEY, account.id);
    else await secureStorage.remove(SESSION_KEY);
    return { ok: true, account };
  });
}

/** Каждый демо-вход начинается с чистых данных: показ можно повторять сколько угодно. */
export function loginDemo(): Promise<AuthResult> {
  return guarded(async () => {
    await clearUserData(DEMO_ACCOUNT.id);
    const account = { ...DEMO_ACCOUNT, createdAt: new Date().toISOString() };
    await AsyncStorage.setItem('auth-demo-started', account.createdAt);
    await secureStorage.set(SESSION_KEY, account.id);
    return { ok: true, account };
  });
}

export async function restoreSession(): Promise<Account | null> {
  try {
    const id = await secureStorage.get(SESSION_KEY);
    if (id === null) return null;
    if (id === DEMO_ACCOUNT.id) {
      const createdAt = await AsyncStorage.getItem('auth-demo-started');
      return { ...DEMO_ACCOUNT, createdAt: createdAt ?? new Date().toISOString() };
    }
    return (await readAccounts()).find((account) => account.id === id) ?? null;
  } catch (error) {
    console.warn('Не удалось восстановить вход', error);
    return null;
  }
}

export async function logout(): Promise<void> {
  try {
    await secureStorage.remove(SESSION_KEY);
  } catch (error) {
    console.warn('Не удалось удалить сессию', error);
  }
}
