export type Prayer = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export type SalahStatus = 'pending' | 'on_time' | 'late' | 'qada' | 'missed';

export interface DailyRecord {
  date: string; // ISO date (YYYY-MM-DD)
  salah: Record<Prayer, SalahStatus>;
  quranPages: number;
  dhikrMorning: number;
  dhikrEvening: number;
  fasting: boolean;
}

export const DEFAULT_DAILY_RECORD: DailyRecord = {
  date: new Date().toISOString().split('T')[0],
  salah: {
    fajr: 'pending',
    dhuhr: 'pending',
    asr: 'pending',
    maghrib: 'pending',
    isha: 'pending',
  },
  quranPages: 0,
  dhikrMorning: 0,
  dhikrEvening: 0,
  fasting: false,
};
