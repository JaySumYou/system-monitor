import si from 'systeminformation';
import { execSync } from 'child_process';
import type { MemoryData } from '@/types/system';

function parseVmStat(): { appMemory: number; wired: number; compressed: number; cached: number } {
  try {
    const output = execSync('vm_stat', { encoding: 'utf-8' });
    const pageSize = 16384; // Apple Silicon default

    const getPages = (label: string): number => {
      const match = output.match(new RegExp(`${label}:\\s+(\\d+)`));
      return match ? parseInt(match[1], 10) : 0;
    };

    const active = getPages('Pages active');
    const wired = getPages('Pages wired down');
    const compressed = getPages('Pages occupied by compressor');
    const purgeable = getPages('Pages purgeable');
    const fileBacked = getPages('File-backed pages');

    return {
      appMemory: active * pageSize,
      wired: wired * pageSize,
      compressed: compressed * pageSize,
      cached: (purgeable + fileBacked) * pageSize,
    };
  } catch {
    return { appMemory: 0, wired: 0, compressed: 0, cached: 0 };
  }
}

export async function getMemoryData(): Promise<MemoryData> {
  const mem = await si.mem();
  const vmStat = parseVmStat();

  return {
    total: mem.total,
    used: mem.used,
    free: mem.free,
    active: mem.active,
    available: mem.available,
    swapTotal: mem.swaptotal,
    swapUsed: mem.swapused,
    ...vmStat,
  };
}
