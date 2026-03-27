import si from 'systeminformation';
import type { DiskData } from '@/types/system';

export async function getDiskData(): Promise<DiskData> {
  const [fsSize, io] = await Promise.all([
    si.fsSize(),
    si.disksIO(),
  ]);

  return {
    volumes: fsSize
      .filter(v => v.size > 0 && !v.mount.startsWith('/private'))
      .map(v => ({
        fs: v.fs,
        type: v.type,
        size: v.size,
        used: v.used,
        available: v.available,
        use: Math.round(v.use * 100) / 100,
        mount: v.mount,
      })),
    io: {
      readPerSec: io.rIO_sec ?? 0,
      writePerSec: io.wIO_sec ?? 0,
    },
  };
}
