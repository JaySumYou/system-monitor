'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  title?: string;
  className?: string;
  delay?: number;
  accent?: 'blue' | 'purple' | 'green' | 'orange' | 'teal' | 'red' | 'cyan';
}

const accentGradients: Record<string, string> = {
  blue: 'rgba(14,165,233,0.07)',
  purple: 'rgba(139,92,246,0.06)',
  green: 'rgba(16,185,129,0.06)',
  orange: 'rgba(245,158,11,0.06)',
  teal: 'rgba(6,182,212,0.07)',
  red: 'rgba(239,68,68,0.06)',
  cyan: 'rgba(103,232,249,0.06)',
};

export function GlassCard({ children, title, className = '', delay = 0, accent }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      className={`glass-card relative rounded-2xl overflow-hidden ${className}`}
    >
      {accent && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 30% 0%, ${accentGradients[accent]} 0%, transparent 70%)`,
          }}
        />
      )}

      <div className="relative">
        {title && (
          <div className="px-5 pt-4 pb-1">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.1em] text-monitor-text-secondary">
              {title}
            </h3>
          </div>
        )}
        <div className="px-5 pb-5 pt-2">{children}</div>
      </div>
    </motion.div>
  );
}
