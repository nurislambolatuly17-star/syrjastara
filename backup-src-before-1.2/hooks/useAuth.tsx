import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import * as auth from '@/services/auth';
import type { AuthError, AuthResult } from '@/services/auth';
import type { Account } from '@/types/user';

interface AuthValue {
  account: Account | null;
  /** false, пока читается сохранённая сессия. */
  ready: boolean;
  /** Каждый метод возвращает код ошибки или null, если вход удался. */
  login: (email: string, password: string, remember: boolean) => Promise<AuthError | null>;
  register: (name: string, email: string, password: string) => Promise<AuthError | null>;
  loginDemo: () => Promise<AuthError | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    auth.restoreSession().then((restored) => {
      setAccount(restored);
      setReady(true);
    });
  }, []);

  const finish = useCallback((result: AuthResult): AuthError | null => {
    if (!result.ok) return result.error;
    setAccount(result.account);
    return null;
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      account,
      ready,
      login: (email, password, remember) =>
        auth.login(email, password, remember).then(finish),
      register: (name, email, password) => auth.register(name, email, password).then(finish),
      loginDemo: () => auth.loginDemo().then(finish),
      logout: () => {
        auth.logout().then(() => setAccount(null));
      },
    }),
    [account, ready, finish],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthValue {
  const value = use(AuthContext);
  if (!value) throw new Error('useAuth: нет AuthProvider');
  return value;
}

const SIGNED_OUT: Account = {
  id: '',
  participantId: '',
  name: '',
  email: '',
  createdAt: '',
  basePoints: 0,
  isDemo: false,
};

/** Данные вошедшего. В момент выхода экраны ещё живы, поэтому null не отдаём. */
export function useAccount(): Account {
  return useAuth().account ?? SIGNED_OUT;
}
