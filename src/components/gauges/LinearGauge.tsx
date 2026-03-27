'use client';

import { motion } from 'framer-motion';
import { useId } from 'react';

interface LinearGaugeProps {
  value: number;
  color?: string;
  secondaryColor?: string;
  height?: number;
  label?: string;
  sublabel?: string;
}

export function LinearGauge({
  value,
  color = 'var(--gauge-blue)',
  secondaryColor,
  height = 6,
  label,
  sublabel,
}: LinearGaugeProps) {
  const id = useId();
  const gradEnd = secondaryColor || color;

  return (
    <div className="w-full">
      {(label || sublabel) && (
        <div className="flex justify-between items-baseline mb-2">
          {label && <span className="text-[13px] font-medium text-monitor-text">{label}</span>}
          {sublabel && <span className="text-[11px] text-monitor-text-secondary">{sublabel}</span>}
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height, background: 'var(--monitor-border)', opacity: 0.7 }}
      >
        <svg width="100%" height={height}>
          <defs>
            <linearGradient id={`bar-grad-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={gradEnd} />
            </linearGradient>
          </defs>
          <motion.rect
            x={0}
            y={0}
            height={height}
            rx={height / 2}
            fill={`url(#bar-grad-${id})`}
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(value, 100)}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>
    </div>
  );
}
