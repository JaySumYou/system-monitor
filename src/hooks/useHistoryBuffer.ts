'use client';

import { useState, useEffect, useRef } from 'react';

export function useHistoryBuffer(
  value: number | null | undefined,
  maxPoints = 60
) {
  const [history, setHistory] = useState<{ time: number; value: number }[]>([]);
  const prevValue = useRef(value);

  useEffect(() => {
    if (value === null || value === undefined) return;
    if (value === prevValue.current && history.length > 0) return;
    prevValue.current = value;

    setHistory((prev) => {
      const next = [...prev, { time: Date.now(), value }];
      return next.length > maxPoints ? next.slice(-maxPoints) : next;
    });
  }, [value, maxPoints, history.length]);

  return history;
}

export function useDualHistoryBuffer(
  rx: number | null | undefined,
  tx: number | null | undefined,
  maxPoints = 60
) {
  const [history, setHistory] = useState<{ time: number; rx: number; tx: number }[]>([]);

  useEffect(() => {
    if (rx === null || rx === undefined || tx === null || tx === undefined) return;

    setHistory((prev) => {
      const next = [...prev, { time: Date.now(), rx, tx }];
      return next.length > maxPoints ? next.slice(-maxPoints) : next;
    });
  }, [rx, tx, maxPoints]);

  return history;
}
