'use client';

import { useSystemData } from '@/hooks/useSystemData';
import { useDualHistoryBuffer } from '@/hooks/useHistoryBuffer';
import { GlassCard } from '@/components/cards/GlassCard';
import { DualLineChart } from '@/components/charts/DualLineChart';
import { SpeedIndicator } from '@/components/charts/SpeedIndicator';
import { PageTransition } from '@/components/layout/PageTransition';
import { formatBytes } from '@/lib/formatters';
import type { NetworkData } from '@/types/system';
import { Wifi, Globe, ArrowDownUp } from 'lucide-react';

export default function NetworkPage() {
  const { data, loading } = useSystemData<NetworkData>('network', 1500);

  const primaryStat = data?.stats?.[0];
  const netHistory = useDualHistoryBuffer(
    primaryStat?.rxSec,
    primaryStat?.txSec
  );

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
          <h1 className="text-[22px] font-extrabold gradient-text-ocean inline-block">Network</h1>
          <p className="text-[13px] text-monitor-text-secondary mt-0.5">Traffic and interfaces</p>
        </div>

        {/* Speed + Chart */}
        <div className="grid grid-cols-3 gap-5">
          <GlassCard title="Current Speed" accent="teal">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2.5 rounded-xl bg-gauge-teal/10">
                <ArrowDownUp className="w-5 h-5 text-gauge-teal" />
              </div>
              {primaryStat ? (
                <SpeedIndicator
                  rxPerSec={primaryStat.rxSec}
                  txPerSec={primaryStat.txSec}
                />
              ) : (
                <div className="text-[13px] text-monitor-text-secondary">No active connection</div>
              )}
            </div>
            {primaryStat && (
              <div className="pt-3 border-t border-monitor-border space-y-2">
                <div className="flex justify-between text-[12px]">
                  <span className="text-monitor-text-secondary">Total Downloaded</span>
                  <span className="font-medium text-monitor-text tabular-nums">{formatBytes(primaryStat.rxTotal)}</span>
                </div>
                <div className="flex justify-between text-[12px]">
                  <span className="text-monitor-text-secondary">Total Uploaded</span>
                  <span className="font-medium text-monitor-text tabular-nums">{formatBytes(primaryStat.txTotal)}</span>
                </div>
              </div>
            )}
          </GlassCard>

          <GlassCard title="Traffic History" className="col-span-2" delay={0.06}>
            <div className="flex items-center gap-5 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-1 rounded-full bg-gauge-blue" />
                <span className="text-[11px] text-monitor-text-secondary">Download</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-1 rounded-full bg-gauge-purple" />
                <span className="text-[11px] text-monitor-text-secondary">Upload</span>
              </div>
            </div>
            <DualLineChart data={netHistory} height={165} />
          </GlassCard>
        </div>

        {/* Interfaces */}
        <GlassCard title="Network Interfaces" delay={0.12}>
          <div className="space-y-2">
            {data.interfaces.map((iface) => (
              <div key={iface.iface} className="flex items-center gap-4 p-3 rounded-xl process-row">
                <div className={`p-2 rounded-lg ${iface.type === 'wireless' ? 'bg-gauge-teal/10' : 'bg-gauge-blue/10'}`}>
                  {iface.type === 'wireless' ? (
                    <Wifi className="w-4 h-4 text-gauge-teal" />
                  ) : (
                    <Globe className="w-4 h-4 text-gauge-blue" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-monitor-text">{iface.iface}</div>
                  <div className="text-[12px] text-monitor-text-secondary font-mono">{iface.ip4}</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-monitor-text-secondary font-mono">{iface.mac}</div>
                  {iface.speed && (
                    <div className="text-[11px] text-monitor-text-secondary">{iface.speed} Mbps</div>
                  )}
                </div>
                <div className="w-2 h-2 rounded-full bg-gauge-green status-dot-active" />
              </div>
            ))}
            {data.interfaces.length === 0 && (
              <div className="text-[13px] text-monitor-text-secondary text-center py-8">
                No active interfaces
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
