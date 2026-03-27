import si from 'systeminformation';
import os from 'os';
import type { OverviewData } from '@/types/system';
import { getBatteryData } from './battery';

export async function getOverviewData(): Promise<OverviewData> {
  const [load, cpu, mem, fsSize, netStats, battery] = await Promise.all([
    si.currentLoad(),
    si.cpu(),
    si.mem(),
    si.fsSize(),
    si.networkStats(),
    getBatteryData(),
  ]);

  const temp = await si.cpuTemperature().catch(() => ({ main: null }));

  const totalDisk = fsSize
    .filter(v => v.size > 0 && !v.mount.startsWith('/private'))
    .reduce((acc, v) => ({ size: acc.size + v.size, used: acc.used + v.used }), { size: 0, used: 0 });

  const stats = Array.isArray(netStats) ? netStats : [netStats];
  const totalNet = stats.reduce(
    (acc, s) => ({ rx: acc.rx + (s.rx_sec ?? 0), tx: acc.tx + (s.tx_sec ?? 0) }),
    { rx: 0, tx: 0 }
  );

  return {
    cpu: {
      model: `${cpu.manufacturer} ${cpu.brand}`,
      load: Math.round(load.currentLoad * 100) / 100,
      cores: cpu.cores,
      speed: cpu.speed,
      temperature: temp.main !== null ? Math.round((temp.main ?? 0) * 10) / 10 : null,
    },
    memory: {
      total: mem.total,
      used: mem.used,
      percent: Math.round((mem.used / mem.total) * 10000) / 100,
    },
    disk: {
      total: totalDisk.size,
      used: totalDisk.used,
      percent: totalDisk.size > 0 ? Math.round((totalDisk.used / totalDisk.size) * 10000) / 100 : 0,
    },
    battery,
    network: {
      rxSec: Math.round(totalNet.rx),
      txSec: Math.round(totalNet.tx),
    },
    uptime: os.uptime(),
    hostname: os.hostname(),
    os: `macOS ${os.release()}`,
    arch: os.arch(),
  };
}
