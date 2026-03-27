'use client';

import { motion } from 'framer-motion';

interface RingSegment {
  value: number;
  color: string;
  label: string;
}

interface RingChartProps {
  segments: RingSegment[];
  size?: number;
  strokeWidth?: number;
  total: number;
}

export function RingChart({ segments, size = 160, strokeWidth = 14, total }: RingChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <div className="flex items-center gap-6">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" style={{ filter: 'drop-shadow(0 0 12px rgba(175, 82, 222, 0.15))' }}>
          {/* Background */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-monitor-border"
            strokeWidth={strokeWidth}
            opacity={0.4}
          />
          {/* Segments */}
          {segments.map((seg, i) => {
            const percent = total > 0 ? (seg.value / total) * 100 : 0;
            const dashLength = (percent / 100) * circumference;
            const dashOffset = circumference - (cumulativePercent / 100) * circumference;
            cumulativePercent += percent;

            return (
              <motion.circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeLinecap="butt"
                strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2.5">
        {segments.map((seg, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div
              className="w-2.5 h-2.5 rounded-full shadow-sm"
              style={{ backgroundColor: seg.color, boxShadow: `0 0 6px ${seg.color}44` }}
            />
            <span className="text-[12px] text-monitor-text-secondary">{seg.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
