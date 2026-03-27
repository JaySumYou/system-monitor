'use client';

import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useId } from 'react';

interface CircularGaugeProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  secondaryColor?: string;
  label?: string;
  sublabel?: string;
  showPercent?: boolean;
  glow?: boolean;
}

export function CircularGauge({
  value,
  size = 120,
  strokeWidth = 8,
  color = 'var(--gauge-blue)',
  secondaryColor,
  label,
  sublabel,
  showPercent = true,
  glow = true,
}: CircularGaugeProps) {
  const id = useId();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const spring = useSpring(0, { stiffness: 60, damping: 20 });
  const offset = useTransform(spring, (v) => circumference - (v / 100) * circumference);
  const displayValue = useTransform(spring, (v) => Math.round(v));

  useEffect(() => {
    spring.set(Math.min(value, 100));
  }, [value, spring]);

  const gradientEnd = secondaryColor || color;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" style={glow ? { filter: `drop-shadow(0 0 12px ${color}55)` } : undefined}>
          <defs>
            <linearGradient id={`gauge-grad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={gradientEnd} />
            </linearGradient>
          </defs>
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Value arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#gauge-grad-${id})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{ strokeDashoffset: offset }}
          />
        </svg>
        {/* Center text */}
        {showPercent && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex items-baseline">
              <motion.span className="text-[28px] font-bold tabular-nums text-monitor-text leading-none">
                {displayValue}
              </motion.span>
              <span className="text-[11px] font-medium text-monitor-text-secondary ml-0.5">%</span>
            </div>
          </div>
        )}
      </div>
      {label && (
        <div className="text-center">
          <div className="text-[13px] font-medium text-monitor-text">{label}</div>
          {sublabel && (
            <div className="text-[11px] text-monitor-text-secondary mt-0.5">{sublabel}</div>
          )}
        </div>
      )}
    </div>
  );
}
