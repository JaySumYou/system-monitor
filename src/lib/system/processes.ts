import si from 'systeminformation';
import type { ProcessesData } from '@/types/system';

export async function getProcessesData(): Promise<ProcessesData> {
  const procs = await si.processes();

  const sorted = procs.list
    .sort((a, b) => b.cpu - a.cpu)
    .slice(0, 100)
    .map(p => ({
      pid: p.pid,
      name: p.name,
      cpu: Math.round(p.cpu * 100) / 100,
      memory: Math.round(p.mem * 100) / 100,
      memRss: p.memRss,
      user: p.user,
      state: p.state,
      started: p.started,
    }));

  return {
    list: sorted,
    all: procs.all,
    running: procs.running,
    sleeping: procs.sleeping,
  };
}
