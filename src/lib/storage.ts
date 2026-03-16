import type { DailyRecord, Prayer, SalahStatus } from './types';

const STORAGE_KEY_PREFIX = 'nur:habits:';

export function getDateKey(date: string) {
  return `${STORAGE_KEY_PREFIX}${date}`;
}

export function getTodayKey() {
  return getDateKey(new Date().toISOString().split('T')[0]);
}

export function readDailyRecord(date: string): DailyRecord | null {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(getDateKey(date));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DailyRecord;
  } catch {
    return null;
  }
}

export function writeDailyRecord(record: DailyRecord) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getDateKey(record.date), JSON.stringify(record));
}

export function updateSalahStatus(
  record: DailyRecord,
  prayer: Prayer,
  status: SalahStatus
): DailyRecord {
  const next: DailyRecord = {
    ...record,
    salah: {
      ...record.salah,
      [prayer]: status,
    },
  };
  writeDailyRecord(next);
  return next;
}

export function updateQuranPages(record: DailyRecord, pages: number) {
  const next: DailyRecord = { ...record, quranPages: pages };
  writeDailyRecord(next);
  return next;
}

export function updateDhikr(record: DailyRecord, session: 'morning' | 'evening', count: number) {
  const next: DailyRecord = {
    ...record,
    dhikrMorning: session === 'morning' ? count : record.dhikrMorning,
    dhikrEvening: session === 'evening' ? count : record.dhikrEvening,
  };
  writeDailyRecord(next);
  return next;
}

export function toggleFasting(record: DailyRecord) {
  const next: DailyRecord = { ...record, fasting: !record.fasting };
  writeDailyRecord(next);
  return next;
}
