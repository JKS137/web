"use client";

import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface FastingToggleProps {
  fasting: boolean;
  onToggle: () => void;
}

export function FastingToggle({ fasting, onToggle }: FastingToggleProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Fasting</CardTitle>
        <p className="text-sm text-muted-foreground">
          Mark today as a fasting day.
        </p>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold">
            {fasting ? 'Fasting ✅' : 'Not fasting'}
          </p>
        </div>
        <Button variant={fasting ? 'destructive' : 'default'} onClick={onToggle}>
          {fasting ? 'Undo' : 'Mark fasting'}
        </Button>
      </CardContent>
    </Card>
  );
}
