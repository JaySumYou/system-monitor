import si from 'systeminformation';
import type { CpuData } from '@/types/system';

export async function getCpuData(): Promise<CpuData> {
  const [cpu, load, temp] = await Promise.all([
    si.cpu(),
    si.currentLoad(),
    si.cpuTemperature(),
  ]);

  return {
    model: `${cpu.manufacturer} ${cpu.brand}`,
    cores: cpu.cores,
    physicalCores: cpu.physicalCores,
    currentLoad: Math.round(load.currentLoad * 100) / 100,
    coreLoads: load.cpus.map(c => Math.round(c.load * 100) / 100),
    temperature: temp.main !== null ? Math.round(temp.main * 10) / 10 : null,
    speed: cpu.speed,
    speedMax: cpu.speedMax,
  };
}
