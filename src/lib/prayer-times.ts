import {
  Coordinates,
  CalculationMethod,
  Madhab,
  PrayerTimes,
  HighLatitudeRule,
} from 'adhan';

import type { Prayer } from './types';

export type PrayerTimesResult = Record<Prayer, Date>;

export type CalculationMethodName = keyof typeof CalculationMethod;
export type MadhabName = keyof typeof Madhab;

export function getPrayerTimes(
  lat: number,
  lng: number,
  date: Date = new Date(),
  method: CalculationMethodName = 'MuslimWorldLeague',
  madhab: MadhabName = 'Shafi'
): PrayerTimesResult {
  const coordinates = new Coordinates(lat, lng);
  const params = (CalculationMethod as any)[method]();
  params.madhab = (Madhab as any)[madhab];
  params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;

  const times = new PrayerTimes(coordinates, date, params);

  return {
    fajr: times.fajr,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha,
  };
}

export function formatPrayerTime(date: Date | null | undefined) {
  if (!date) return '--:--';
  return date.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });
}
