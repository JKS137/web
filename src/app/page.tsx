"use client";

import { useEffect, useMemo, useState } from 'react';
import { PrayerCard } from '@/components/PrayerCard';
import { QuranProgress } from '@/components/QuranProgress';
import { DhikrCounter } from '@/components/DhikrCounter';
import { FastingToggle } from '@/components/FastingToggle';
import { HijriDate } from '@/components/HijriDate';
import { formatPrayerTime, getPrayerTimes, PrayerTimesResult } from '@/lib/prayer-times';
import {
  DEFAULT_DAILY_RECORD,
  DailyRecord,
  Prayer,
  SalahStatus,
} from '@/lib/types';
import {
  readDailyRecord,
  toggleFasting,
  updateDhikr,
  updateQuranPages,
  updateSalahStatus,
  writeDailyRecord,
} from '@/lib/storage';
import { getSettings, setSettings } from '@/lib/settings';

const DEFAULT_COORDINATES = { lat: 21.4225, lng: 39.8262 };

export default function Home() {
  const today = useMemo(() => new Date(), []);
  const dateKey = useMemo(() => today.toISOString().split('T')[0], [today]);
  const [record, setRecord] = useState<DailyRecord | null>(() => {
    if (typeof window === 'undefined') return null;
    const stored = readDailyRecord(dateKey);
    if (stored) return stored;
    const initial = { ...DEFAULT_DAILY_RECORD, date: dateKey };
    writeDailyRecord(initial);
    return initial;
  });
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimesResult | null>(null);
  const [settings, setSettingsState] = useState(() => getSettings());
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    const loadPrayerTimes = (lat: number, lng: number) => {
      const times = getPrayerTimes(lat, lng, today);
      setPrayerTimes(times);
    };

    if (!navigator.geolocation) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocationError('Geolocation not supported, using default location.');
      loadPrayerTimes(DEFAULT_COORDINATES.lat, DEFAULT_COORDINATES.lng);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadPrayerTimes(position.coords.latitude, position.coords.longitude);
      },
      () => {
        setLocationError('Unable to access location; using default prayer times.');
        loadPrayerTimes(DEFAULT_COORDINATES.lat, DEFAULT_COORDINATES.lng);
      },
      { maximumAge: 60_000, timeout: 10_000 }
    );
  }, [dateKey, today]);

  const handleSalahStatusChange = (prayer: Prayer, status: SalahStatus) => {
    if (!record) return;
    const next = updateSalahStatus(record, prayer, status);
    setRecord(next);
  };

  const handleQuranPagesChange = (pages: number) => {
    if (!record) return;
    const next = updateQuranPages(record, pages);
    setRecord(next);
  };

  const handleDhikrChange = (session: 'morning' | 'evening', count: number) => {
    if (!record) return;
    const next = updateDhikr(record, session, count);
    setRecord(next);
  };

  const handleFastingToggle = () => {
    if (!record) return;
    const next = toggleFasting(record);
    setRecord(next);
  };

  const handleGoalChange = (goal: number) => {
    setSettings({ quranDailyGoal: goal });
    setSettingsState((current) => ({ ...current, quranDailyGoal: goal }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Nur</h1>
              <p className="text-sm text-muted-foreground">
                Daily habits for Salah, Quran, dhikr and fasting.
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{today.toDateString()}</p>
              <p className="text-xs text-muted-foreground">{formatPrayerTime(today)}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <HijriDate date={today} />
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-sm font-medium text-muted-foreground">Settings</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <label className="text-sm font-medium">Daily Quran goal</label>
                <input
                  type="number"
                  value={settings.quranDailyGoal}
                  min={1}
                  className="h-10 w-24 rounded-md border border-input bg-transparent px-3 text-sm"
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    if (!Number.isNaN(next) && next > 0) {
                      handleGoalChange(next);
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </header>

        {locationError ? (
          <div className="rounded-2xl border border-warning/40 bg-warning/10 p-4 text-sm text-foreground">
            {locationError}
          </div>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Prayer times</h2>
              <span className="text-sm text-muted-foreground">
                {prayerTimes ? 'Local time' : 'Loading...'}
              </span>
            </div>
            {prayerTimes ? (
              <div className="grid gap-3">
                {(Object.keys(prayerTimes) as Array<Prayer>).map((prayer) => (
                  <PrayerCard
                    key={prayer}
                    prayer={prayer}
                    time={prayerTimes[prayer]}
                    status={record?.salah[prayer] ?? 'pending'}
                    onStatusChange={handleSalahStatusChange}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Fetching prayer times…</p>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <QuranProgress
              pages={record?.quranPages ?? 0}
              goal={settings.quranDailyGoal}
              onChange={handleQuranPagesChange}
            />

            <DhikrCounter
              session="morning"
              count={record?.dhikrMorning ?? 0}
              onChange={(count) => handleDhikrChange('morning', count)}
            />

            <DhikrCounter
              session="evening"
              count={record?.dhikrEvening ?? 0}
              onChange={(count) => handleDhikrChange('evening', count)}
            />

            <FastingToggle
              fasting={record?.fasting ?? false}
              onToggle={handleFastingToggle}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
