export interface UserSettings {
  quranDailyGoal: number;
}

const SETTINGS_KEY = 'nur:settings';

export function getSettings(): UserSettings {
  if (typeof window === 'undefined') return { quranDailyGoal: 5 };
  const raw = window.localStorage.getItem(SETTINGS_KEY);
  if (!raw) return { quranDailyGoal: 5 };
  try {
    const parsed = JSON.parse(raw) as UserSettings;
    return {
      quranDailyGoal: typeof parsed.quranDailyGoal === 'number' ? parsed.quranDailyGoal : 5,
    };
  } catch {
    return { quranDailyGoal: 5 };
  }
}

export function setSettings(settings: Partial<UserSettings>) {
  if (typeof window === 'undefined') return;
  const current = getSettings();
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...current, ...settings }));
}
