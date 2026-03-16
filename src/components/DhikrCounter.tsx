"use client";

import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface DhikrCounterProps {
  session: 'morning' | 'evening';
  count: number;
  onChange: (count: number) => void;
}

const sessionLabels: Record<'morning' | 'evening', string> = {
  morning: 'Morning adhkar',
  evening: 'Evening adhkar',
};

export function DhikrCounter({ session, count, onChange }: DhikrCounterProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{sessionLabels[session]}</CardTitle>
        <p className="text-sm text-muted-foreground">Tap to update progress</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-semibold">{count}</p>
            <p className="text-sm text-muted-foreground">counts</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => onChange(Math.max(0, count - 1))}
            >
              -
            </Button>
            <Button variant="outline" onClick={() => onChange(count + 1)}>
              +
            </Button>
            <Button variant="ghost" onClick={() => onChange(0)}>
              Reset
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
