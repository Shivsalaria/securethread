import type { AuthUser } from '@/modules/auth/redux/types/Auth';

const STORAGE_KEY = 'scope-completion-v1';
export const SCOPE_COMPLETION_EVENT = 'scope-completion-updated';

export interface ScopeCompletionRecord {
  scopeKey: string;
  scopeName: string;
  profileName: string;
  completed: boolean;
  completedAt?: string;
  completedBy?: string;
  completedById?: string;
}

type ScopeCompletionStore = Record<string, ScopeCompletionRecord>;

const isBrowser = typeof window !== 'undefined';

const readStore = (): ScopeCompletionStore => {
  if (!isBrowser) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

const writeStore = (store: ScopeCompletionStore) => {
  if (!isBrowser) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  window.dispatchEvent(new Event(SCOPE_COMPLETION_EVENT));
};

export const getScopeCompletion = (scopeKey: string): ScopeCompletionRecord | null => {
  const store = readStore();
  return store[scopeKey] ?? null;
};

export const setScopeCompletion = ({
  scopeKey,
  scopeName,
  profileName,
  completed,
  user,
}: {
  scopeKey: string;
  scopeName: string;
  profileName: string;
  completed: boolean;
  user: AuthUser | null;
}) => {
  const store = readStore();
  const existing = store[scopeKey];
  const resolvedCompletedByName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim();
  const fallbackCompletedBy = resolvedCompletedByName || user?.email || 'Unknown User';

  store[scopeKey] = {
    scopeKey,
    scopeName,
    profileName,
    completed,
    completedAt: completed ? existing?.completedAt ?? new Date().toISOString() : undefined,
    completedBy: completed ? (existing?.completedBy ?? fallbackCompletedBy) : undefined,
    completedById: completed ? existing?.completedById ?? user?.id : undefined,
  };

  writeStore(store);
};

export const getCompletedScopeLeaderboard = () => {
  const store = readStore();
  const values = Object.values(store).filter((entry) => entry.completed && entry.completedBy);

  const grouped: Record<
    string,
    { user: string; completedScopes: number; firstCompletedAt?: string; scopeNames: string[] }
  > = {};

  for (const entry of values) {
    const user = entry.completedBy || 'Unknown User';
    if (!grouped[user]) {
      grouped[user] = {
        user,
        completedScopes: 0,
        firstCompletedAt: entry.completedAt,
        scopeNames: [],
      };
    }
    grouped[user].completedScopes += 1;
    grouped[user].scopeNames.push(`${entry.scopeName} (${entry.profileName})`);
    if (
      entry.completedAt &&
      (!grouped[user].firstCompletedAt ||
        new Date(entry.completedAt).getTime() < new Date(grouped[user].firstCompletedAt!).getTime())
    ) {
      grouped[user].firstCompletedAt = entry.completedAt;
    }
  }

  return Object.values(grouped).sort((a, b) => {
    if (b.completedScopes !== a.completedScopes) return b.completedScopes - a.completedScopes;
    if (a.firstCompletedAt && b.firstCompletedAt) {
      return new Date(a.firstCompletedAt).getTime() - new Date(b.firstCompletedAt).getTime();
    }
    return a.user.localeCompare(b.user);
  });
};
