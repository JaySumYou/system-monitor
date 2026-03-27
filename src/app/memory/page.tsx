'use client';

import { useSystemData } from '@/hooks/useSystemData';
import { GlassCard } from '@/components/cards/GlassCard';
import { RingChart } from '@/components/gauges/RingChart';
import { CircularGauge } from '@/components/gauges/CircularGauge';
import { LinearGauge } from '@/components/gauges/LinearGauge';
import { PageTransition } from '@/components/layout/PageTransition';
import { formatBytes } from '@/lib/formatters';
import type { MemoryData, ProcessesData } from '@/types/system';
import { AlertTriangle } from 'lucide-react';

export default function MemoryPage() {
  const { data, loading } = useSystemData<MemoryData>('memory', 2000);
  const { data: procsData } = useSystemData<ProcessesData>('processes', 3000);

  if (loading || !data) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-10 h-10 spinner" />
        </div>
      </PageTransition>
    );
  }

  const usedPercent = (data.used / data.total) * 100;
  const swapPercent = data.swapTotal > 0 ? (data.swapUsed / data.swapTotal) * 100 : 0;
  const isHighPressure = usedPercent > 90;

  const segments = [
    { value: data.appMemory, color: 'var(--mem-app)', label: `App: ${formatBytes(data.appMemory)}` },
    { value: data.wired, color: 'var(--mem-wired)', label: `Wired: ${formatBytes(data.wired)}` },
    { value: data.compressed, color: 'var(--mem-compressed)', label: `Compressed: ${formatBytes(data.compressed)}` },
    { value: data.cached, color: 'var(--mem-cached)', label: `Cached: ${formatBytes(data.cached)}` },
  ].filter(s => s.value > 0);

  const topMemProcs = procsData?.list
    .sort((a, b) => b.memory - a.memory)
    .slice(0, 10) ?? [];

  return (
    <PageTransition>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-extrabold gradient-text-ocean inline-block">Memory</h1>
            <p className="text-[13px] text-monitor-text-secondary mt-0.5">
              {formatBytes(data.used)} of {formatBytes(data.total)} used
            </p>
          </div>
          {isHighPressure && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card border-gauge-orange/30">
              <AlertTriangle className="w-4 h-4 text-gauge-orange" />
              <span className="text-[12px] font-medium text-gauge-orange">High Memory Pressure</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Memory Breakdown */}
          <GlassCard title="Memory Breakdown" accent="purple">
            <div className="flex flex-col items-center gap-4">
              <RingChart
                segments={segments}
                total={data.total}
                size={180}
                strokeWidth={16}
              />
              <div className="text-[14px] font-semibold text-monitor-text">
                {formatBytes(data.used)} / {formatBytes(data.total)}
              </div>
            </div>
          </GlassCard>

          {/* Usage & Swap */}
          <div className="space-y-5">
            <GlassCard title="Physical Memory" delay={0.06} accent="purple">
              <div className="flex items-center gap-6">
                <CircularGauge
                  value={usedPercent}
                  size={100}
                  strokeWidth={8}
                  color="var(--gauge-purple)"
                  secondaryColor="var(--gauge-pink)"
                />
                <div className="space-y-1">
                  <div className="text-[12px] text-monitor-text-secondary">Available</div>
                  <div className="text-[18px] font-bold text-monitor-text">{formatBytes(data.available)}</div>
                  <div className="text-[11px] text-monitor-text-secondary">Free: {formatBytes(data.free)}</div>
                </div>
              </div>
            </GlassCard>

            <GlassCard title="Swap" delay={0.12} accent={swapPercent > 70 ? 'red' : 'purple'}>
              <LinearGauge
                value={swapPercent}
                color={swapPercent > 70 ? 'var(--gauge-red)' : 'var(--gauge-indigo)'}
                secondaryColor={swapPercent > 70 ? 'var(--gauge-orange)' : 'var(--gauge-purple)'}
                height={8}
                label="Swap Usage"
                sublabel={`${formatBytes(data.swapUsed)} / ${formatBytes(data.swapTotal)}`}
              />
              {swapPercent > 50 && (
                <p className="text-[11px] text-gauge-orange mt-2">
                  High swap usage may cause slowdowns
                </p>
              )}
            </GlassCard>
          </div>
        </div>

        {/* Top Memory Consumers */}
        <GlassCard title="Top Memory Consumers" delay={0.18}>
          <div className="space-y-3">
            {topMemProcs.map((proc, i) => (
              <div key={proc.pid} className="flex items-center gap-3 process-row rounded-lg px-2 py-1.5 -mx-2">
                <span className="text-[10px] text-monitor-text-secondary w-5 text-right tabular-nums">{i + 1}</span>
                <span className="text-[13px] font-medium text-monitor-text w-44 truncate">{proc.name}</span>
                <div className="flex-1">
                  <LinearGauge
                    value={proc.memory}
                    color="var(--gauge-purple)"
                    secondaryColor="var(--gauge-pink)"
                    height={5}
                  />
                </div>
                <span className="text-[12px] text-monitor-text-secondary w-14 text-right tabular-nums">
                  {proc.memory.toFixed(1)}%
                </span>
                <span className="text-[11px] text-monitor-text-secondary w-20 text-right tabular-nums">
                  {formatBytes(proc.memRss * 1024)}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
