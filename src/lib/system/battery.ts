import si from 'systeminformation';
import type { BatteryData } from '@/types/system';

export async function getBatteryData(): Promise<BatteryData> {
  const battery = await si.battery();

  return {
    hasBattery: battery.hasBattery,
    percent: battery.percent,
    isCharging: battery.isCharging,
    timeRemaining: battery.timeRemaining,
    cycleCount: battery.cycleCount,
    acConnected: battery.acConnected,
  };
}
