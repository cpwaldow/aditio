import type { PlanId, ThemeMode } from './plans';

const STORAGE_KEY = 'saas-calculator:user-state:v1';

type BillingPeriod = 'monthly' | 'yearly';

export interface UserState {
  currentPlan: PlanId;
  currentTheme: ThemeMode;
  billingPeriod: BillingPeriod;
  dailyAdditionsCount: number;
  lastResetDate: string; // ISO date (yyyy-mm-dd)
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultState(): UserState {
  const today = todayISO();

  return {
    currentPlan: 'bronze',
    currentTheme: 'dark',
    billingPeriod: 'monthly',
    dailyAdditionsCount: 0,
    lastResetDate: today,
  };
}

export function loadUserState(): UserState {
  if (typeof localStorage === 'undefined') {
    return getDefaultState();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }

    const parsed = JSON.parse(raw) as Partial<UserState>;
    const base = getDefaultState();

    const state: UserState = {
      ...base,
      ...parsed,
    };

    return normalizeDailyCount(state);
  } catch {
    return getDefaultState();
  }
}

export function saveUserState(state: UserState): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function normalizeDailyCount(state: UserState): UserState {
  const today = todayISO();

  if (state.lastResetDate !== today) {
    return {
      ...state,
      dailyAdditionsCount: 0,
      lastResetDate: today,
    };
  }

  return state;
}

export function incrementDailyAdditions(state: UserState): UserState {
  const normalized = normalizeDailyCount(state);

  const next: UserState = {
    ...normalized,
    dailyAdditionsCount: normalized.dailyAdditionsCount + 1,
  };

  saveUserState(next);

  return next;
}

export function updatePlan(state: UserState, plan: PlanId): UserState {
  const next: UserState = {
    ...state,
    currentPlan: plan,
  };

  saveUserState(next);

  return next;
}

export function updateTheme(state: UserState, theme: ThemeMode): UserState {
  const next: UserState = {
    ...state,
    currentTheme: theme,
  };

  saveUserState(next);

  return next;
}

export function updateBillingPeriod(
  state: UserState,
  period: BillingPeriod,
): UserState {
  const next: UserState = {
    ...state,
    billingPeriod: period,
  };

  saveUserState(next);

  return next;
}
