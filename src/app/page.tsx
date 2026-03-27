'use client';

import { useRealtimeStream } from '@/hooks/useRealtimeStream';
import { useHistoryBuffer } from '@/hooks/useHistoryBuffer';
import { GlassCard } from '@/components/cards/GlassCard';
import { CircularGauge } from '@/components/gauges/CircularGauge';
import { LinearGauge } from '@/components/gauges/LinearGauge';
import { RealtimeLineChart } from '@/components/charts/RealtimeLineChart';
import { SpeedIndicator } from '@/components/charts/SpeedIndicator';
import { AnimatedNumber } from '@/components/gauges/AnimatedNumber';
import { PageTransition } from '@/components/layout/PageTransition';
import { formatBytes, formatUptime } from '@/lib/formatters';
import type { OverviewData } from '@/types/system';
import {
  Clock,
  Monitor,
  Cpu,
  Battery,
  BatteryCharging,
  Zap,
  Server,
} from 'lucide-react';

export default function DashboardPage() {
  const data = useRealtimeStream<OverviewData>('/api/system/stream');
  const cpuHistory = useHistoryBuffer(data?.cpu.load);

  if (!data) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 spinner" />
            <span className="text-sm text-monitor-text-secondary">Loading system data...</span>
          </div>
        </div>
      </PageTransition>
    );
  }

  const BatteryIcon = data.battery.isCharging ? BatteryCharging : Battery;

  return (
    <PageTransition>
      <div className="space-y-5">
        {/* Page header */}
        <div className="mb-2">
          <h1 className="text-[22px] font-extrabold gradient-text-ocean inline-block">Dashboard</h1>
          <p className="text-[13px] text-monitor-text-secondary mt-0.5">Real-time system overview</p>
        </div>

        {/* Top Row: Main gauges */}
        <div className="grid grid-cols-3 gap-5">
          {/* CPU */}
          <GlassCard title="CPU" delay={0} accent="blue">
            <div className="flex flex-col items-center gap-3">
              <CircularGauge
                value={data.cpu.load}
                size={140}
                strokeWidth={10}
                color="var(--gauge-blue)"
                secondaryColor="var(--gauge-teal)"
              />
              <div className="text-center">
                <div className="text-[12px] font-medium text-monitor-text">{data.cpu.model}</div>
                <div className="text-[11px] text-monitor-text-secondary mt-0.5">
                  {data.cpu.cores} cores &middot; {data.cpu.speed} GHz
                  {data.cpu.temperature !== null && (
                    <span className="text-gauge-orange"> &middot; {data.cpu.temperature}°C</span>
                  )}
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Memory */}
          <GlassCard title="Memory" delay={0.06} accent="purple">
            <div className="flex flex-col items-center gap-3">
              <CircularGauge
                value={data.memory.percent}
                size={140}
                strokeWidth={10}
                color="var(--gauge-purple)"
                secondaryColor="var(--gauge-pink)"
              />
              <div className="text-center">
                <div className="text-[13px] font-medium text-monitor-text">
                  <AnimatedNumber
                    value={data.memory.used}
                    format={(n) => formatBytes(n)}
                  />
                  <span className="text-monitor-text-secondary"> / {formatBytes(data.memory.total)}</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Battery / Disk */}
          <GlassCard title={data.battery.hasBattery ? "Battery" : "Disk"} delay={0.12} accent={data.battery.hasBattery ? 'green' : 'orange'}>
            {data.battery.hasBattery ? (
              <div className="flex flex-col items-center gap-3">
                <CircularGauge
                  value={data.battery.percent}
                  size={140}
                  strokeWidth={10}
                  color={data.battery.percent < 20 ? 'var(--gauge-red)' : 'var(--gauge-green)'}
                  secondaryColor={data.battery.percent < 20 ? 'var(--gauge-orange)' : 'var(--gauge-teal)'}
                />
                <div className="flex items-center gap-1.5 text-[12px] text-monitor-text-secondary">
                  <BatteryIcon className="w-3.5 h-3.5" />
                  <span>{data.battery.isCharging ? 'Charging' : 'On Battery'}</span>
                  {data.battery.acConnected && <Zap className="w-3 h-3 text-gauge-orange" />}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <CircularGauge
                  value={data.disk.percent}
                  size={140}
                  strokeWidth={10}
                  color="var(--gauge-orange)"
                  secondaryColor="var(--gauge-red)"
                />
                <div className="text-center">
                  <div className="text-[13px] font-medium text-monitor-text">
                    {formatBytes(data.disk.used)}
                    <span className="text-monitor-text-secondary"> / {formatBytes(data.disk.total)}</span>
                  </div>
                </div>
              </div>
            )}
          </GlassCard>
        </div>

        {/* Middle Row: CPU History + Network */}
        <div className="grid grid-cols-2 gap-5">
          <GlassCard title="CPU History" delay={0.18} accent="blue">
            <RealtimeLineChart
              data={cpuHistory}
              color="var(--gauge-blue)"
              height={140}
            />
          </GlassCard>

          <GlassCard title="Network" delay={0.24} accent="teal">
            <SpeedIndicator
              rxPerSec={data.network.rxSec}
              txPerSec={data.network.txSec}
            />
            <div className="mt-4 space-y-3">
              <LinearGauge
                value={Math.min((data.network.rxSec / 1048576) * 100, 100)}
                color="var(--gauge-blue)"
                secondaryColor="var(--gauge-teal)"
                height={5}
                label="Download"
              />
              <LinearGauge
                value={Math.min((data.network.txSec / 1048576) * 100, 100)}
                color="var(--gauge-purple)"
                secondaryColor="var(--gauge-pink)"
                height={5}
                label="Upload"
              />
            </div>
          </GlassCard>
        </div>

        {/* Bottom Row: Disk + System Info */}
        <div className="grid grid-cols-2 gap-5">
          {data.battery.hasBattery && (
            <GlassCard title="Disk" delay={0.3} accent="orange">
              <LinearGauge
                value={data.disk.percent}
                color="var(--gauge-orange)"
                secondaryColor="var(--gauge-red)"
                height={8}
                label="Storage"
                sublabel={`${formatBytes(data.disk.used)} / ${formatBytes(data.disk.total)}`}
              />
            </GlassCard>
          )}

          <GlassCard title="System" delay={0.36} className={data.battery.hasBattery ? '' : 'col-span-2'}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Server, label: 'Host', value: data.hostname },
                { icon: Clock, label: 'Uptime', value: formatUptime(data.uptime) },
                { icon: Cpu, label: 'Arch', value: data.arch },
                { icon: Monitor, label: 'OS', value: data.os },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-monitor-sidebar-active">
                    <item.icon className="w-3.5 h-3.5 text-gauge-blue" />
                  </div>
                  <div>
                    <div className="text-[10px] text-monitor-text-secondary uppercase tracking-wider">{item.label}</div>
                    <div className="text-[13px] font-medium text-monitor-text truncate max-w-[140px]">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
