'use client';

import { useState, useEffect } from 'react';

export function useRealtimeStream<T>(url: string) {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const source = new EventSource(url);

    source.onmessage = (event) => {
      try {
        setData(JSON.parse(event.data));
      } catch {
        // skip parse errors
      }
    };

    source.onerror = () => {
      source.close();
      // Reconnect after 3 seconds
      setTimeout(() => {
        const newSource = new EventSource(url);
        newSource.onmessage = (event) => {
          try {
            setData(JSON.parse(event.data));
          } catch {
            // skip
          }
        };
      }, 3000);
    };

    return () => source.close();
  }, [url]);

  return data;
}
