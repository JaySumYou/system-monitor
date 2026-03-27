import si from 'systeminformation';
import type { NetworkData } from '@/types/system';

export async function getNetworkData(): Promise<NetworkData> {
  const [interfaces, stats] = await Promise.all([
    si.networkInterfaces(),
    si.networkStats(),
  ]);

  const ifaceList = Array.isArray(interfaces) ? interfaces : [interfaces];
  const statsList = Array.isArray(stats) ? stats : [stats];

  return {
    interfaces: ifaceList
      .filter(i => i.ip4 && i.ip4 !== '' && i.operstate === 'up')
      .map(i => ({
        iface: i.iface,
        ip4: i.ip4,
        ip6: i.ip6,
        mac: i.mac,
        type: i.type,
        speed: i.speed,
        operstate: i.operstate,
      })),
    stats: statsList.map(s => ({
      iface: s.iface,
      rxSec: Math.round(s.rx_sec ?? 0),
      txSec: Math.round(s.tx_sec ?? 0),
      rxTotal: s.rx_bytes,
      txTotal: s.tx_bytes,
    })),
  };
}
