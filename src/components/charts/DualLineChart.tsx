'use client';

import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';

interface DualDataPoint {
  time: number;
  rx: number;
  tx: number;
}

interface DualLineChartProps {
  data: DualDataPoint[];
  height?: number;
  maxValue?: number;
}

export function DualLineChart({ data, height = 160, maxValue }: DualLineChartProps) {
  const max = maxValue ?? Math.max(...data.map(d => Math.max(d.rx, d.tx)), 1024);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
        <defs>
          <linearGradient id="gradient-rx" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gauge-blue)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="var(--gauge-blue)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="gradient-tx" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gauge-purple)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="var(--gauge-purple)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <XAxis dataKey="time" hide />
        <YAxis domain={[0, max]} hide />
        <Area
          type="monotone"
          dataKey="rx"
          stroke="var(--gauge-blue)"
          strokeWidth={2}
          fill="url(#gradient-rx)"
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="tx"
          stroke="var(--gauge-purple)"
          strokeWidth={2}
          fill="url(#gradient-tx)"
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
