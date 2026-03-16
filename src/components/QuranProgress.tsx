"use client";

import { useMemo } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';

interface QuranProgressProps {
  pages: number;
  goal: number;
  onChange: (pages: number) => void;
}

export function QuranProgress({ pages, goal, onChange }: QuranProgressProps) {
  const percentage = useMemo(() => {
    if (goal <= 0) return 0;
    return Math.min(100, Math.round((pages / goal) * 100));
  }, [pages, goal]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Quran progress</CardTitle>
        <p className="text-sm text-muted-foreground">Daily goal: {goal} pages</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Input
            type="number"
            value={pages}
            min={0}
            step={1}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (!Number.isNaN(value)) onChange(value);
            }}
          />
          <Button
            variant="outline"
            onClick={() => onChange(Math.max(0, pages - 1))}
          >
            -1
          </Button>
          <Button variant="outline" onClick={() => onChange(pages + 1)}>
            +1
          </Button>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{pages} pages completed</span>
          <span>{percentage}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
