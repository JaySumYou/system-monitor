'use client';

import { useState, useEffect, useCallback } from 'react';

export function useSystemData<T>(endpoint: string, intervalMs: number = 2000) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(`/api/system/${endpoint}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // silently skip
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    let active = true;

    const poll = async () => {
      if (!active) return;
      await fetchData();
    };

    poll();
    const id = setInterval(poll, intervalMs);

    return () => {
      active = false;
      clearInterval(id);
    };
  }, [fetchData, intervalMs]);

  return { data, loading };
}
