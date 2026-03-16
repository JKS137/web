"use client";

import { useMemo } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import type { Prayer, SalahStatus } from '@/lib/types';
import { formatPrayerTime } from '@/lib/prayer-times';

const statusLabels: Record<SalahStatus, string> = {
  pending: 'Pending',
  on_time: 'On time',
  late: 'Late',
  qada: 'Qada',
  missed: 'Missed',
};

const statusStyles: Record<SalahStatus, string> = {
  pending: 'bg-muted text-foreground',
  on_time: 'bg-emerald-600 text-white',
  late: 'bg-amber-600 text-white',
  qada: 'bg-indigo-600 text-white',
  missed: 'bg-destructive text-white',
};

const statusCycle: SalahStatus[] = ['pending', 'on_time', 'late', 'qada', 'missed'];

interface PrayerCardProps {
  prayer: Prayer;
  time: Date | null;
  status: SalahStatus;
  onStatusChange: (prayer: Prayer, status: SalahStatus) => void;
}

export function PrayerCard({ prayer, time, status, onStatusChange }: PrayerCardProps) {
  const label = useMemo(() => {
    const nameMap: Record<Prayer, string> = {
      fajr: 'Fajr',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    };
    return nameMap[prayer];
  }, [prayer]);

  const nextStatus = useMemo(() => {
    const index = statusCycle.indexOf(status);
    const nextIndex = (index + 1) % statusCycle.length;
    return statusCycle[nextIndex];
  }, [status]);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle>{label}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {formatPrayerTime(time)}
            </p>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyles[status]
            }`}
          >
            {statusLabels[status]}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex items-center justify-end">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(prayer, nextStatus)}
        >
          Mark {statusLabels[nextStatus]}
        </Button>
      </CardContent>
    </Card>
  );
}
