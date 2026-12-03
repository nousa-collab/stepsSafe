import { useState, useEffect, useCallback } from "react";

export interface ActivityLog {
  id: string;
  exerciseId: string;
  date: string; // YYYY-MM-DD
  durationMinutes: number;
}

export interface UserProfile {
  name: string;
  email: string;
  weeklyTargetSessions: number;
  comfortLevel: "beginner" | "intermediate";
  isAuthenticated: boolean;
}

export const ACTIVITY_LOGS_KEY = "safestep_activity_logs";
export const USER_PROFILE_KEY = "safestep_user";

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createSeedActivityLogs(): ActivityLog[] {
  const today = new Date();
  const seedPlan: Array<{ daysAgo: number; exerciseId: string; durationMinutes: number }> = [
    { daysAgo: 13, exerciseId: "bal-001", durationMinutes: 8 },
    { daysAgo: 13, exerciseId: "pos-001", durationMinutes: 5 },
    { daysAgo: 12, exerciseId: "str-001", durationMinutes: 10 },
    { daysAgo: 11, exerciseId: "mob-001", durationMinutes: 4 },
    { daysAgo: 11, exerciseId: "pos-002", durationMinutes: 6 },
    { daysAgo: 9, exerciseId: "bal-002", durationMinutes: 6 },
    { daysAgo: 9, exerciseId: "str-002", durationMinutes: 12 },
    { daysAgo: 8, exerciseId: "pos-003", durationMinutes: 5 },
    { daysAgo: 7, exerciseId: "mob-002", durationMinutes: 5 },
    { daysAgo: 6, exerciseId: "bal-001", durationMinutes: 8 },
    { daysAgo: 6, exerciseId: "pos-001", durationMinutes: 5 },
    { daysAgo: 5, exerciseId: "str-001", durationMinutes: 10 },
    { daysAgo: 4, exerciseId: "str-003", durationMinutes: 8 },
    { daysAgo: 4, exerciseId: "pos-002", durationMinutes: 6 },
    { daysAgo: 3, exerciseId: "bal-003", durationMinutes: 10 },
    { daysAgo: 2, exerciseId: "mob-003", durationMinutes: 6 },
    { daysAgo: 2, exerciseId: "pos-003", durationMinutes: 5 },
    { daysAgo: 1, exerciseId: "bal-001", durationMinutes: 8 },
    { daysAgo: 1, exerciseId: "mob-001", durationMinutes: 4 },
  ];

  return seedPlan.map((entry, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() - entry.daysAgo);
    return {
      id: `seed-${idx + 1}`,
      exerciseId: entry.exerciseId,
      date: formatLocalDate(d),
      durationMinutes: entry.durationMinutes,
    };
  });
}

export const defaultUserProfile: UserProfile = {
  name: "Claire Moreau",
  email: "claire.moreau@exemple.fr",
  weeklyTargetSessions: 5,
  comfortLevel: "beginner",
  isAuthenticated: false,
};

export function useLocalStorage<T>(key: string, initialValue: T | (() => T)) {
  const readValue = useCallback((): T => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item) as T;
      }
      const resolved =
        typeof initialValue === "function"
          ? (initialValue as () => T)()
          : initialValue;
      window.localStorage.setItem(key, JSON.stringify(resolved));
      return resolved;
    } catch {
      return typeof initialValue === "function"
        ? (initialValue as () => T)()
        : initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      setStoredValue((prev) => {
        const valueToStore = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
          window.dispatchEvent(new CustomEvent("safestep-storage", { detail: { key } }));
        } catch {
          // Ignore storage quota errors gracefully
        }
        return valueToStore;
      });
    },
    [key]
  );

  useEffect(() => {
    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<{ key?: string }>;
      if (!custom.detail?.key || custom.detail.key === key) {
        try {
          const item = window.localStorage.getItem(key);
          if (item !== null) {
            setStoredValue(JSON.parse(item) as T);
          }
        } catch {
          // Ignore parse errors
        }
      }
    };

    window.addEventListener("safestep-storage", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("safestep-storage", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [key]);

  return [storedValue, setValue] as const;
}
