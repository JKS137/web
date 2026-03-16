"use client";

import { formatHijri } from '@/lib/hijri';

export function HijriDate({ date }: { date: Date }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="text-sm font-medium text-muted-foreground">Hijri</div>
      <div className="text-lg font-semibold">{formatHijri(date)}</div>
    </div>
  );
}
