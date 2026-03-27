export interface CpuData {
  model: string;
  cores: number;
  physicalCores: number;
  currentLoad: number;
  coreLoads: number[];
  temperature: number | null;
  speed: number;
  speedMax: number;
}

export interface MemoryData {
  total: number;
  used: number;
  free: number;
  active: number;
  available: number;
  swapTotal: number;
  swapUsed: number;
  appMemory: number;
  wired: number;
  compressed: number;
  cached: number;
}

export interface DiskVolume {
  fs: string;
  type: string;
  size: number;
  used: number;
  available: number;
  use: number;
  mount: string;
}

export interface DiskIO {
  readPerSec: number;
  writePerSec: number;
}

export interface DiskData {
  volumes: DiskVolume[];
  io: DiskIO;
}

export interface NetworkInterface {
  iface: string;
  ip4: string;
  ip6: string;
  mac: string;
  type: string;
  speed: number | null;
  operstate: string;
}

export interface NetworkStats {
  iface: string;
  rxSec: number;
  txSec: number;
  rxTotal: number;
  txTotal: number;
}

export interface NetworkData {
  interfaces: NetworkInterface[];
  stats: NetworkStats[];
}

export interface BatteryData {
  hasBattery: boolean;
  percent: number;
  isCharging: boolean;
  timeRemaining: number;
  cycleCount: number;
  acConnected: boolean;
}

export interface ProcessInfo {
  pid: number;
  name: string;
  cpu: number;
  memory: number;
  memRss: number;
  user: string;
  state: string;
  started: string;
}

export interface ProcessesData {
  list: ProcessInfo[];
  all: number;
  running: number;
  sleeping: number;
}

export interface OverviewData {
  cpu: {
    model: string;
    load: number;
    cores: number;
    speed: number;
    temperature: number | null;
  };
  memory: {
    total: number;
    used: number;
    percent: number;
  };
  disk: {
    total: number;
    used: number;
    percent: number;
  };
  battery: BatteryData;
  network: {
    rxSec: number;
    txSec: number;
  };
  uptime: number;
  hostname: string;
  os: string;
  arch: string;
}

export interface ChartDataPoint {
  time: number;
  value: number;
}

export interface DualChartDataPoint {
  time: number;
  rx: number;
  tx: number;
}
