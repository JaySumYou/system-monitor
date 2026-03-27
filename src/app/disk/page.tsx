'use client';

import { useSystemData } from '@/hooks/useSystemData';
import { GlassCard } from '@/components/cards/GlassCard';
import { LinearGauge } from '@/components/gauges/LinearGauge';
import { PageTransition } from '@/components/layout/PageTransition';
import { SpeedIndicator } from '@/components/charts/SpeedIndicator';
import { formatBytes } from '@/lib/formatters';
import type { DiskData } from '@/types/system';
import { HardDrive, ArrowDownUp } from 'lucide-react';

export default function DiskPage() {
  const { data, loading } = useSystemData<DiskData>('disk', 3000);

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
        <div>
          <h1 className="text-[22px] font-extrabold gradient-text-ocean inline-block">Disk</h1>
          <p className="text-[13px] text-monitor-text-secondary mt-0.5">Storage volumes and I/O</p>
        </div>

        {/* I/O Speed */}
        <GlassCard title="Disk I/O" accent="orange">
          <div className="flex items-center gap-6">
            <div className="p-2.5 rounded-xl bg-gauge-orange/10">
              <ArrowDownUp className="w-5 h-5 text-gauge-orange" />
            </div>
            <SpeedIndicator
              rxPerSec={data.io.readPerSec}
              txPerSec={data.io.writePerSec}
            />
          </div>
        </GlassCard>

        {/* Volumes */}
        <div className="space-y-4">
          {data.volumes.map((vol, i) => (
            <GlassCard key={vol.mount} delay={i * 0.06} accent={vol.use > 90 ? 'red' : vol.use > 70 ? 'orange' : undefined}>
              <div className="flex items-start gap-4">
                <div className={`p-2.5 rounded-xl ${vol.use > 90 ? 'bg-gauge-red/10' : 'bg-gauge-orange/10'}`}>
                  <HardDrive className={`w-5 h-5 ${vol.use > 90 ? 'text-gauge-red' : 'text-gauge-orange'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline mb-2">
                    <div>
                      <span className="text-[14px] font-semibold text-monitor-text">{vol.mount}</span>
                      <span className="text-[11px] text-monitor-text-secondary ml-2">{vol.fs}</span>
                    </div>
                    <span className="text-[11px] text-monitor-text-secondary px-2 py-0.5 rounded-md bg-monitor-surface">
                      {vol.type}
                    </span>
                  </div>
                  <LinearGauge
                    value={vol.use}
                    color={vol.use > 90 ? 'var(--gauge-red)' : vol.use > 70 ? 'var(--gauge-orange)' : 'var(--gauge-blue)'}
                    secondaryColor={vol.use > 90 ? 'var(--gauge-orange)' : vol.use > 70 ? 'var(--gauge-red)' : 'var(--gauge-teal)'}
                    height={8}
                    sublabel={`${formatBytes(vol.used)} / ${formatBytes(vol.size)} (${formatBytes(vol.available)} free)`}
                  />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
