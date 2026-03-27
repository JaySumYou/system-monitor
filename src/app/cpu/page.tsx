'use client';

import { useSystemData } from '@/hooks/useSystemData';
import { useHistoryBuffer } from '@/hooks/useHistoryBuffer';
import { GlassCard } from '@/components/cards/GlassCard';
import { CircularGauge } from '@/components/gauges/CircularGauge';
import { RealtimeLineChart } from '@/components/charts/RealtimeLineChart';
import { PageTransition } from '@/components/layout/PageTransition';
import type { CpuData } from '@/types/system';
import { Thermometer, Zap } from 'lucide-react';

export default function CpuPage() {
  const { data, loading } = useSystemData<CpuData>('cpu', 1500);
  const loadHistory = useHistoryBuffer(data?.currentLoad);

  if (loading || !data) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-10 h-10 spinner" />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-extrabold gradient-text-ocean inline-block">CPU</h1>
            <p className="text-[13px] text-monitor-text-secondary mt-0.5">{data.model}</p>
          </div>
          <div className="flex items-center gap-3">
            {data.temperature !== null && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card">
                <Thermometer className="w-4 h-4 text-gauge-orange" />
                <span className="text-[13px] font-semibold text-monitor-text">{data.temperature}°C</span>
              </div>
            )}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card">
              <Zap className="w-4 h-4 text-gauge-blue" />
              <span className="text-[13px] font-semibold text-monitor-text">{data.speed} GHz</span>
            </div>
          </div>
        </div>

        {/* Overall + History */}
        <div className="grid grid-cols-3 gap-5">
          <GlassCard title="Overall Load" accent="blue">
            <div className="flex flex-col items-center">
              <CircularGauge
                value={data.currentLoad}
                size={160}
                strokeWidth={12}
                color="var(--gauge-blue)"
                secondaryColor="var(--gauge-teal)"
              />
              <div className="mt-3 space-y-0.5 text-center">
                <div className="text-[12px] text-monitor-text-secondary">
                  {data.physicalCores} Physical &middot; {data.cores} Logical
                </div>
                <div className="text-[11px] text-monitor-text-secondary">
                  Max {data.speedMax} GHz
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard title="Load History" className="col-span-2" delay={0.06} accent="blue">
            <RealtimeLineChart
              data={loadHistory}
              color="var(--gauge-blue)"
              height={185}
            />
          </GlassCard>
        </div>

        {/* Per-Core */}
        <GlassCard title={`Per-Core Usage (${data.cores} cores)`} delay={0.12}>
          <div className="grid grid-cols-4 gap-5 sm:grid-cols-6 md:grid-cols-8">
            {data.coreLoads.map((load, i) => (
              <CircularGauge
                key={i}
                value={load}
                size={72}
                strokeWidth={5}
                color={load > 80 ? 'var(--gauge-red)' : load > 50 ? 'var(--gauge-orange)' : 'var(--gauge-blue)'}
                secondaryColor={load > 80 ? 'var(--gauge-orange)' : load > 50 ? 'var(--gauge-red)' : 'var(--gauge-teal)'}
                label={`Core ${i}`}
                glow={load > 50}
              />
            ))}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
