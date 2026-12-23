import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { useAuth } from '@/hooks/useAuth';
import { resolveCheckIn, type CheckInResult } from '@/services/checkIn';
import { toDayKey } from '@/services/dates';
import { POINTS_PER_CHECK_IN } from '@/services/levels';
import { EMPTY_USER_DATA, loadUserData, saveUserData } from '@/services/userData';
import type { TopicId } from '@/types/catalog';
import type { UserData } from '@/types/user';

interface AppDataValue {
  data: UserData;
  /** true, когда загружены данные именно вошедшего пользователя. */
  ready: boolean;
  points: number;
  toggleFavorite: (itemId: string) => void;
  apply: (itemId: string) => void;
  withdraw: (itemId: string) => void;
  checkIn: (code: string) => CheckInResult;
  addReview: (itemId: string, rating: number, text: string) => void;
  markRead: (ids: string[]) => void;
  toggleTopic: (topic: TopicId) => void;
}

const AppDataContext = createContext<AppDataValue | null>(null);

const now = () => new Date().toISOString();

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { account } = useAuth();
  const accountId = account?.id;
  const [state, setState] = useState<{ owner?: string; data: UserData }>({ data: EMPTY_USER_DATA });
  // Последнее состояние без ожидания рендера: камера может прислать
  // один и тот же код дважды подряд.
  const latest = useRef(state);

  useEffect(() => {
    let active = true;
    const replace = (next: { owner?: string; data: UserData }) => {
      latest.current = next;
      setState(next);
    };
    if (accountId === undefined) {
      replace({ data: EMPTY_USER_DATA });
    } else {
      loadUserData(accountId).then((data) => {
        if (active) replace({ owner: accountId, data });
      });
    }
    return () => {
      active = false;
    };
  }, [accountId]);

  const update = useCallback((change: (data: UserData) => UserData) => {
    const { owner, data } = latest.current;
    if (owner === undefined) return;
    const next = { owner, data: change(data) };
    latest.current = next;
    setState(next);
    saveUserData(owner, next.data).catch((error: unknown) => {
      console.warn('Не удалось сохранить данные', error);
    });
  }, []);

  const value = useMemo<AppDataValue>(
    () => ({
      data: state.data,
      ready: accountId !== undefined && state.owner === accountId,
      points: (account?.basePoints ?? 0) + state.data.checkIns.length * POINTS_PER_CHECK_IN,
      toggleFavorite: (itemId) =>
        update((data) => ({
          ...data,
          favorites: data.favorites.includes(itemId)
            ? data.favorites.filter((id) => id !== itemId)
            : [itemId, ...data.favorites],
        })),
      apply: (itemId) =>
        update((data) =>
          data.applications.some((entry) => entry.itemId === itemId)
            ? data
            : { ...data, applications: [{ itemId, at: now() }, ...data.applications] },
        ),
      withdraw: (itemId) =>
        update((data) => ({
          ...data,
          applications: data.applications.filter((entry) => entry.itemId !== itemId),
        })),
      checkIn: (code) => {
        const result = resolveCheckIn(code, latest.current.data, toDayKey(new Date()));
        if (result.status === 'ok') {
          const entry = { itemId: result.item.id, at: now() };
          update((data) => ({ ...data, checkIns: [entry, ...data.checkIns] }));
        }
        return result;
      },
      addReview: (itemId, rating, text) =>
        update((data) => ({
          ...data,
          reviews: [
            { itemId, rating, text: text.trim(), at: now() },
            ...data.reviews.filter((entry) => entry.itemId !== itemId),
          ],
        })),
      markRead: (ids) =>
        update((data) => ({
          ...data,
          readNotifications: [...new Set([...data.readNotifications, ...ids])],
        })),
      toggleTopic: (topic) =>
        update((data) => ({
          ...data,
          topics: data.topics.includes(topic)
            ? data.topics.filter((id) => id !== topic)
            : [...data.topics, topic],
        })),
    }),
    [account, accountId, state, update],
  );

  return <AppDataContext value={value}>{children}</AppDataContext>;
}

export function useAppData(): AppDataValue {
  const value = use(AppDataContext);
  if (!value) throw new Error('useAppData: нет AppDataProvider');
  return value;
}
